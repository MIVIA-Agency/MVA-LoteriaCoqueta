// Private order dashboard API (/api/dashboard/*), used by public/dashboard.html.
// Orders come live from Stripe (paid Checkout Sessions, incl. Payment Links); the family's
// progress checkboxes are stored in the DASHBOARD KV namespace as key metadata (one key per order).
// Secrets: STRIPE_READ_KEY (restricted, read-only: Checkout Sessions + PaymentIntents), DASHBOARD_PASSWORD.

const enc = new TextEncoder();
const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

async function samePassword(given, real) {
  if (!given || !real) return false;
  const [a, b] = await Promise.all([given, real].map((s) => crypto.subtle.digest('SHA-256', enc.encode(s))));
  return crypto.subtle.timingSafeEqual(a, b);
}

async function stripeGet(env, path) {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, { headers: { Authorization: `Bearer ${env.STRIPE_READ_KEY}` } });
  const data = await res.json();
  if (!res.ok) throw Object.assign(new Error(`Stripe: ${data.error?.message || res.status}`), { status: 502 });
  return data;
}

async function paidSessions(env) {
  const out = [];
  let after = '';
  for (let page = 0; page < 30; page++) {
    const q = new URLSearchParams({ limit: '100', status: 'complete' });
    q.append('expand[]', 'data.payment_intent');
    if (after) q.set('starting_after', after);
    const data = await stripeGet(env, `checkout/sessions?${q}`);
    out.push(...data.data.filter((s) => s.payment_status === 'paid'));
    if (!data.has_more || !data.data.length) break;
    after = data.data[data.data.length - 1].id;
  }
  return out;
}

async function normalize(env, s, localZips) {
  const pi = s.payment_intent && typeof s.payment_intent === 'object' ? s.payment_intent : {};
  const ship = pi.shipping || s.collected_information?.shipping_details || s.shipping_details || {};
  const a = ship.address || s.customer_details?.address || {};
  const md = pi.metadata || {};
  let lines = Object.keys(md).filter((k) => /^item_\d+$/.test(k))
    .sort((x, y) => Number(x.slice(5)) - Number(y.slice(5))).map((k) => md[k]);
  if (!lines.length) { // Payment Links and anything else without our metadata: use the line items
    const li = await stripeGet(env, `checkout/sessions/${s.id}/line_items?limit=100`);
    lines = li.data.map((l) => `${l.quantity} × ${l.description || ''}`);
  }
  const zip = (a.postal_code || '').slice(0, 5);
  return {
    id: s.id,
    created: s.created,
    lang: s.locale === 'en' ? 'en' : 'es',
    name: s.customer_details?.name || ship.name || '',
    shipName: ship.name || '',
    email: s.customer_details?.email || '',
    phone: (s.customer_details?.phone || pi.shipping?.phone || '').replace(/\D/g, '').slice(-10),
    addr: { line1: a.line1 || '', line2: a.line2 || '', city: a.city || '', state: a.state || '', zip },
    local: localZips.has(zip),
    lines,
    total: s.amount_total,
    paymentLink: !!s.payment_link,
  };
}

async function allState(env) {
  const state = {};
  let cursor;
  do {
    const r = await env.DASHBOARD.list({ prefix: 's:', cursor });
    for (const k of r.keys) state[k.name.slice(2)] = k.metadata || {};
    cursor = r.list_complete ? undefined : r.cursor;
  } while (cursor);
  return state;
}

// Orders typed in by hand (TikTok, Facebook, in person...): one KV value per order, key "m:<id>".
async function manualOrders(env) {
  const keys = [];
  let cursor;
  do {
    const r = await env.DASHBOARD.list({ prefix: 'm:', cursor });
    keys.push(...r.keys.map((k) => k.name));
    cursor = r.list_complete ? undefined : r.cursor;
  } while (cursor);
  const vals = await Promise.all(keys.map((k) => env.DASHBOARD.get(k, 'json')));
  return vals.filter(Boolean);
}
const str = (v, n) => String(v ?? '').slice(0, n);
function cleanManual(o) {
  const items = (Array.isArray(o.items) ? o.items : []).slice(0, 40).map((i) => ({
    p: str(i.p, 40), d: str(i.d, 30), c: str(i.c, 30), org: str(i.org, 10), qty: Math.min(50, Math.max(1, parseInt(i.qty, 10) || 1)),
  }));
  return {
    name: str(o.name, 80), phone: str(o.phone, 20).replace(/\D/g, '').slice(-10), email: str(o.email, 120),
    origin: str(o.origin, 30), lang: o.lang === 'en' ? 'en' : 'es', del: str(o.del, 10),
    addr: { line1: str(o.addr?.line1, 120), line2: str(o.addr?.line2, 60), city: str(o.addr?.city, 60), state: str(o.addr?.state, 4), zip: str(o.addr?.zip, 10) },
    items, total: Math.max(0, Math.round(Number(o.total) * 100) || 0), pay: o.pay === 'paid' ? 'paid' : 'cod', method: str(o.method, 30),
    notes: str(o.notes, 800), created: Number(o.created) || Math.floor(Date.now() / 1000),
  };
}

const FIELDS = { msg: 'b', made: 'b', out: 'b', asap: 'b', old: 'b', paid: 'b', track: 's', choice: 's', del: 's', note: 's' };

export async function handleDashboard(request, env, localZips) {
  if (!env.STRIPE_READ_KEY || !env.DASHBOARD_PASSWORD || !env.DASHBOARD) return json({ error: 'not configured' }, 503);
  if (!(await samePassword(request.headers.get('x-dashboard-key'), env.DASHBOARD_PASSWORD))) return json({ error: 'wrong password' }, 401);
  const path = new URL(request.url).pathname;
  try {
    if (path === '/api/dashboard/orders' && request.method === 'GET') {
      const [sessions, state, manual] = await Promise.all([paidSessions(env), allState(env), manualOrders(env)]);
      const orders = await Promise.all(sessions.map((s) => normalize(env, s, localZips)));
      return json({ orders, state, manual });
    }
    if (path === '/api/dashboard/manual' && request.method === 'POST') {
      const { order } = await request.json();
      if (!order || typeof order !== 'object' || !String(order.name || '').trim()) return json({ error: 'name required' }, 400);
      const id = /^m_[a-z0-9]{6,20}$/.test(order.id || '') ? order.id : 'm_' + crypto.randomUUID().replace(/-/g, '').slice(0, 12);
      const clean = { id, ...cleanManual(order) };
      await env.DASHBOARD.put(`m:${id}`, JSON.stringify(clean));
      return json({ order: clean });
    }
    if (path === '/api/dashboard/manual-delete' && request.method === 'POST') {
      const { id } = await request.json();
      if (!/^m_[a-z0-9]{6,20}$/.test(id || '')) return json({ error: 'bad request' }, 400);
      await Promise.all([env.DASHBOARD.delete(`m:${id}`), env.DASHBOARD.delete(`s:${id}`)]);
      return json({ ok: true });
    }
    if (path === '/api/dashboard/state' && request.method === 'POST') {
      const { id, patch } = await request.json();
      if (!/^(cs_(live|test)_\w+|m_[a-z0-9]{6,20})$/.test(id || '') || !patch || typeof patch !== 'object') return json({ error: 'bad request' }, 400);
      const key = `s:${id}`;
      const { metadata } = await env.DASHBOARD.getWithMetadata(key);
      const next = { ...(metadata || {}) };
      for (const [k, v] of Object.entries(patch)) {
        if (FIELDS[k] === 'b') next[k] = !!v;
        else if (FIELDS[k] === 's') next[k] = String(v ?? '').slice(0, k === 'note' ? 600 : 60);
      }
      await env.DASHBOARD.put(key, '1', { metadata: next }); // KV metadata limit is 1024 bytes
      return json({ state: next });
    }
    return json({ error: 'not found' }, 404);
  } catch (e) {
    return json({ error: e.message }, e.status || 500);
  }
}
