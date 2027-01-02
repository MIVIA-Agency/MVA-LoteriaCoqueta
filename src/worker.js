import { handleDashboard } from './dashboard.js';

/**
 * Lotería Coqueta: Cloudflare Worker.
 * Serves the static site from ./public and runs these endpoints:
 *   POST /api/shipping-rates  USPS prices (via Shippo) for a cart + US address
 *   POST /api/checkout        creates the Stripe Checkout session
 *   POST /api/purchase        confirms a session is paid, for the Meta Pixel Purchase event (gracias.html)
 *
 * Secrets (wrangler secret put <NAME>; locally in .dev.vars; never commit):
 *   STRIPE_SECRET_KEY   sk_test_... / sk_live_...
 *   SHIPPO_API_KEY      shippo_test_... / shippo_live_...
 *   SHIP_FROM_NAME, SHIP_FROM_STREET, SHIP_FROM_CITY, SHIP_FROM_STATE, SHIP_FROM_ZIP   sender address
 *
 * Prices and shipping weights live HERE and are the ones charged. The prices shown in
 * public/assets/site.js are for display only: keep both lists in sync when a price changes.
 */

// grams / mm are the bare piece. TODO: replace with packed weights once the client weighs them.
const CATALOG = {
  'kit-completo': { name: { es: 'Kit completo', en: 'Complete kit' }, cents: 8999, coins: true, freeShipping: true, designs: ['sakura', 'mandala'] },
  'fichero': { name: { es: 'Fichero', en: 'Fichero (token canister)' }, cents: 3999, coins: true, freeShipping: true, designs: ['sakura', 'mandala'], extra: { cents: 999, grams: 150 } }, // extra = optional +100 tokens (same as site.js extraFichas; grams is an estimate)
  'caja-cartas': {
    name: { es: 'Caja para cartas', en: 'Card box' },
    sizes: {
      chica: { name: { es: 'Chica', en: 'Small' }, cents: 1499, grams: 164, mm: [150, 130, 65] },
      // grande: { name: { es: 'Grande', en: 'Large' }, cents: 1499 },  // not available yet
    },
  },
  'porta-bebida': { name: { es: 'Porta bebida', en: 'Can holder' }, cents: 1599, grams: 127, mm: [130, 80, 80] },
  'contenedor-snacks': { name: { es: 'Contenedor para snacks', en: 'Snack container' }, cents: 699, grams: 67, mm: [89, 89, 63] },
  'porta-desinfectante': { name: { es: 'Porta desinfectante', en: 'Hand sanitizer holder' }, cents: 599, grams: 19, mm: [54, 52, 35] },
  'colgador-bolsa': { name: { es: 'Colgador de bolsa', en: 'Purse hook' }, cents: 599, grams: 18, mm: [90, 90, 40] }, // TODO: real size
  'abre-latas': { name: { es: 'Llavero abre latas', en: 'Keychain can opener' }, cents: 599, grams: 7, mm: [52, 52, 8] },
  'fichas': { name: { es: 'Fichas magnéticas (100)', en: 'Magnetic tokens (100)' }, cents: 999, grams: 150, mm: [120, 90, 40], designs: ['sakura', 'mandala'], defaultDesign: 'sakura' }, // loose 100-pack; defaultDesign covers pages opened before it had a design choice; grams/mm are estimates (same as fichero extra)
};

// Packaging allowance until real packed weights exist: box + padding, plus 1 in of padding on every side.
const PACKAGING_GRAMS = 113; // 4 oz
const PADDING_MM = 25;

const SERVICES = { usps_ground_advantage: 'USPS Ground Advantage', usps_priority: 'USPS Priority Mail' };

// Only designs that can be ordered today. Rosas (Jardín line) and Azteca (Raíces line) show as "coming soon" in site.js:
// to launch one, add it here (rosas: { es: 'Rosas', en: 'Roses' }, azteca: { es: 'Azteca', en: 'Aztec' }), to fichero.designs, and set available: true in site.js.
const DESIGNS = { sakura: 'Sakura', mandala: 'Mandala', liso: { es: 'Liso', en: 'Plain' } };
const COLORS = {
  'rosa-bebe': { es: 'Rosa bebé', en: 'Baby pink' },
  'morado': { es: 'Morado', en: 'Purple' },
  'verde': { es: 'Verde neón', en: 'Neon green' },
  'celeste-turquesa': { es: 'Celeste turquesa', en: 'Turquoise' },
  'verde-agua': { es: 'Verde agua', en: 'Teal' },
  'rojo': { es: 'Rojo', en: 'Red' },
  'amarillo': { es: 'Amarillo', en: 'Yellow' },
  'azul': { es: 'Azul', en: 'Blue' },
};
// Coin organizer layouts (made-to-fit spot per coin): Mixto 4Q/3D/2N, 8 quarters, pesos 2/2/2/2.
const COIN_SETS = {
  usd: { keys: ['q', 'd', 'n'], tag: { q: 'Q', d: 'D', n: 'N' } },
  mxn: { keys: ['p1', 'p2', 'p5', 'p10'], tag: { p1: '×$1', p2: '×$2', p5: '×$5', p10: '×$10' } },
};
const COIN_PRESETS = {
  mixto: { cur: 'usd', name: { es: 'Mixto', en: 'Mixed' }, mix: { q: 4, d: 3, n: 2 } },
  quarters: { cur: 'usd', name: { es: 'Solo quarters', en: 'Quarters only' }, mix: { q: 8, d: 0, n: 0 } },
  dimes: { cur: 'usd', name: { es: 'Solo dimes', en: 'Dimes only' }, mix: { q: 0, d: 8, n: 0 }, hidden: true },
  nickels: { cur: 'usd', name: { es: 'Solo nickels', en: 'Nickels only' }, mix: { q: 0, d: 0, n: 8 }, hidden: true },
  custom: { cur: 'usd', name: { es: 'Personalizado', en: 'Custom' }, hidden: true },
  'mixto-mxn': { cur: 'mxn', name: { es: 'Pesos MX, mixto', en: 'MX pesos, mixed' }, mix: { p1: 2, p2: 2, p5: 2, p10: 2 } },
  'custom-mxn': { cur: 'mxn', name: { es: 'Pesos MX, personalizado', en: 'MX pesos, custom' }, hidden: true },
};

// Free hand delivery area, roughly Peñitas to Mercedes and up to Hargill. Everything else ships by USPS.
const LOCAL_ZIPS = new Set([
  '78501', '78502', '78503', '78504', '78505', // McAllen
  '78539', '78540', '78541', '78542', // Edinburg
  '78572', '78573', '78574', // Mission, Palmview, Alton
  '78576', // Peñitas
  '78577', // Pharr
  '78589', // San Juan
  '78516', // Alamo
  '78537', // Donna
  '78596', '78599', // Weslaco
  '78570', // Mercedes
  '78543', // Elsa
  '78538', // Edcouch, Monte Alto
  '78562', // La Villa
  '78549', // Hargill
  '78558', // La Blanca
  '78557', // Hidalgo
  '78579', // Progreso
]);

const PROMO_ENDS = Date.parse('2027-01-11T06:00:00Z'); // New Year free shipping, end of Jan 10 2027 Central Time (same as site.js)
const FREE_SHIP_MIN_CENTS = 6500;
// High-demand Christmas note shown on the Stripe pay button, until the end of Dec 25 2026 (same as site.js RUSH).
const RUSH_ENDS = Date.parse('2026-12-26T06:00:00Z');
const RUSH_PREP = {
  es: 'Por alta demanda, no garantizamos que tu pedido llegue antes de Navidad. De Peñitas a Mercedes es más probable porque lo entregamos nosotros. Cerrado el 25 de dic.',
  en: "Due to high demand, we can't guarantee your order arrives by Christmas. From Peñitas to Mercedes it's more likely, since we deliver it ourselves. Closed Dec 25.",
};

const LABELS = {
  es: { size: 'Tamaño', design: 'Diseño', color: 'Color', coins: 'Monedas', notes: 'Notas', extra: (n) => `+${n} fichas extra (no caben en el bote)`, freeShipping: 'Envío gratis por Año Nuevo', freeShippingMin: 'Envío gratis (pedido de $65 o más)', localRgv: 'Entrega local, más rápida (Peñitas a Mercedes)', prep: 'Tu pedido se prepara en 3–5 días hábiles y luego se envía.' },
  en: { size: 'Size', design: 'Design', color: 'Color', coins: 'Coins', notes: 'Notes', extra: (n) => `+${n} extra tokens (don't fit in the canister)`, freeShipping: 'Free New Year shipping', freeShippingMin: 'Free shipping (order of $65+)', localRgv: 'Local delivery, faster (Peñitas to Mercedes)', prep: 'Your order is ready in 3–5 business days, then it ships.' },
};

const US_STATES = new Set('AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY PR'.split(' '));

class BadRequest extends Error {}
const fail = (msg) => { throw new BadRequest(msg); };

/* ---------- Cart validation ---------- */

/** Checks one cart line against the catalog and returns what to charge and ship for it. */
function validateItem(raw, lang) {
  const product = CATALOG[raw?.productId] || fail('unknown product');
  if (product.soldOut) fail('product sold out');
  const qty = Number(raw.qty);
  if (!Number.isInteger(qty) || qty < 1 || qty > 20) fail('bad quantity');
  const designId = raw.design ?? product.defaultDesign;
  const d = (Object.hasOwn(DESIGNS, designId) && DESIGNS[designId]) || fail('bad design');
  if (product.designs && !product.designs.includes(designId)) fail('design not offered for this product');
  const design = typeof d === 'string' ? d : d[lang];
  const color = COLORS[raw.color]?.[lang] || fail('bad color');
  const L = LABELS[lang];

  const details = [];
  let { cents, grams, mm } = product;
  if (product.sizes) {
    const size = product.sizes[raw.size] || fail('bad size');
    ({ cents, grams, mm } = size);
    details.push(`${L.size}: ${size.name[lang]}`);
  }
  details.push(`${L.design}: ${design}`);
  details.push(`${L.color}: ${color}`);

  if (product.coins) {
    const c = raw.coins;
    const preset = (c && Object.hasOwn(COIN_PRESETS, c.preset) && COIN_PRESETS[c.preset]) || fail('bad coin option');
    if (preset.hidden) fail('coin option no longer offered');
    const { keys, tag } = COIN_SETS[preset.cur];
    const mix = c.mix && typeof c.mix === 'object' ? c.mix : fail('bad coin mix');
    if (Object.keys(mix).some((k) => !keys.includes(k))) fail('bad coin mix');
    const v = Object.fromEntries(keys.map((k) => [k, mix[k] ?? 0]));
    if (!keys.every((k) => Number.isInteger(v[k]) && v[k] >= 0)) fail('bad coin mix');
    const total = keys.reduce((s, k) => s + v[k], 0);
    // Each offered option has a fixed layout; the hidden custom builders used 8 columns.
    if (!preset.mix && total !== 8) fail('coin columns must add up to 8');
    if (preset.mix && keys.some((k) => preset.mix[k] !== v[k])) fail('coin mix does not match option');
    details.push(`${L.coins}: ${preset.name[lang]} (${keys.filter((k) => v[k]).map((k) => v[k] + tag[k]).join('/')})`);
  }

  if (raw.extra) {
    // Number of 100-token packs (old carts sent `true` for one pack).
    const packs = raw.extra === true ? 1 : Number(raw.extra);
    if (!product.extra) fail('extra tokens not offered');
    if (!Number.isInteger(packs) || packs < 1 || packs > 10) fail('bad extra tokens');
    cents += product.extra.cents * packs;
    if (grams != null) grams += product.extra.grams * packs; // the fichero has no weight yet (ships free); see pending box weights
    details.push(L.extra(packs * 100));
  }

  const notes = String(raw.notes || '').replace(/\s+/g, ' ').trim().slice(0, 200);
  if (notes) details.push(`${L.notes}: ${notes}`);

  return { id: raw.productId, name: product.name[lang], cents, qty, grams, mm, description: details.join(' · '), freeShipping: !!product.freeShipping };
}

export function validateCart(body) {
  const lang = body?.lang === 'en' ? 'en' : 'es';
  const rawItems = Array.isArray(body?.items) ? body.items : fail('no items');
  if (!rawItems.length || rawItems.length > 30) fail('bad item count');
  const items = rawItems.map((i) => validateItem(i, lang));
  // Through Jan 10 2027 (Central Time) a kit or fichero makes the whole order ship free;
  // from Jan 11 2027 orders of $65 or more ship free. The site shows the same rule.
  const subtotal = items.reduce((s, i) => s + i.cents * i.qty, 0);
  const needsShipping = Date.now() < PROMO_ENDS ? !items.some((i) => i.freeShipping) : subtotal < FREE_SHIP_MIN_CENTS;
  return { lang, items, needsShipping };
}

export function validateAddress(a) {
  const clean = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
  const addr = {
    name: clean(a?.name, 80), street1: clean(a?.street1, 100), street2: clean(a?.street2, 100),
    city: clean(a?.city, 60), state: clean(a?.state, 2).toUpperCase(), zip: clean(a?.zip, 10), country: 'US',
  };
  if (!addr.name || !addr.street1 || !addr.city) fail('incomplete address');
  if (!US_STATES.has(addr.state)) fail('bad state');
  if (!/^\d{5}(-\d{4})?$/.test(addr.zip)) fail('bad zip');
  return addr;
}

/* ---------- Shipping (Shippo) ---------- */

/** One box for the whole order: summed weight + packaging, and a box roughly big enough for everything. */
export function parcelFor(items) {
  let grams = PACKAGING_GRAMS, volume = 0, longest = 0, middle = 0, shortest = 0;
  for (const it of items) {
    const [a, b, c] = [...it.mm].sort((x, y) => y - x);
    grams += it.grams * it.qty;
    volume += a * b * c * it.qty;
    longest = Math.max(longest, a); middle = Math.max(middle, b); shortest = Math.max(shortest, c);
  }
  const v = volume * 1.25; // pieces never pack perfectly
  const L = Math.max(longest, Math.cbrt(v));
  const W = Math.max(middle, Math.sqrt(v / L));
  const H = Math.max(shortest, v / (L * W));
  const inches = (mm) => ((mm + 2 * PADDING_MM) / 25.4).toFixed(1);
  return { length: inches(L), width: inches(W), height: inches(H), distance_unit: 'in', weight: String(grams), mass_unit: 'g' };
}

function shipFrom(env) {
  const a = { name: env.SHIP_FROM_NAME, street1: env.SHIP_FROM_STREET, city: env.SHIP_FROM_CITY, state: env.SHIP_FROM_STATE, zip: env.SHIP_FROM_ZIP, country: 'US' };
  if (!env.SHIPPO_API_KEY || Object.values(a).some((v) => !v)) {
    const err = new Error('shipping not configured');
    err.status = 503;
    throw err;
  }
  return a;
}

async function shippo(env, path, body) {
  const res = await fetch(`https://api.goshippo.com${path}`, {
    method: 'POST',
    headers: { Authorization: `ShippoToken ${env.SHIPPO_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error('Shippo error', res.status, JSON.stringify(data).slice(0, 300));
    const err = new Error('shipping provider error');
    err.status = 502;
    throw err;
  }
  return data;
}

/** Live USPS rates for the cart, cheapest per service we offer. */
async function quote(env, items, addr, lang) {
  const from = shipFrom(env);
  const checked = await shippo(env, '/addresses/', { ...addr, validate: true });
  if (checked.validation_results && checked.validation_results.is_valid === false) fail('address not found');

  const shipment = await shippo(env, '/shipments/', { address_from: from, address_to: addr, parcels: [parcelFor(items)], async: false });
  const rates = {};
  for (const r of shipment.rates || []) {
    const service = r.servicelevel?.token;
    if (r.provider !== 'USPS' || !SERVICES[service]) continue;
    const cents = Math.ceil(Number(r.amount) * 100);
    if (!rates[service] || cents < rates[service].cents) rates[service] = { service, name: SERVICES[service], cents, days: r.estimated_days ?? null };
  }
  const list = Object.values(rates).sort((a, b) => a.cents - b.cents);
  if (!list.length) fail('no rates for this address');
  // Hand delivery nearby: same price as the cheapest USPS option, but faster.
  if (LOCAL_ZIPS.has(addr.zip.slice(0, 5))) list.unshift({ service: 'local_rgv', name: LABELS[lang].localRgv, cents: list[0].cents, days: null });
  return list;
}

/* ---------- Stripe ---------- */

/** Builds the form fields for POST /v1/checkout/sessions. `shipping` is null for free-shipping orders. */
export function buildCheckoutParams(cart, origin, shipping) {
  const { lang, items } = cart;
  const L = LABELS[lang];
  const p = new URLSearchParams();
  p.set('mode', 'payment');
  p.set('locale', lang);
  p.set('success_url', `${origin}/gracias.html?session_id={CHECKOUT_SESSION_ID}`);
  p.set('cancel_url', `${origin}/productos.html`);
  p.set('phone_number_collection[enabled]', 'true');
  p.set('custom_text[submit][message]', Date.now() < RUSH_ENDS ? RUSH_PREP[lang] : L.prep);

  items.forEach((it, i) => {
    p.set(`line_items[${i}][quantity]`, String(it.qty));
    p.set(`line_items[${i}][price_data][currency]`, 'usd');
    p.set(`line_items[${i}][price_data][unit_amount]`, String(it.cents));
    p.set(`line_items[${i}][price_data][product_data][name]`, it.name);
    p.set(`line_items[${i}][price_data][product_data][description]`, it.description);
    // Also on the payment itself, so the order details show on the payment page in the Stripe dashboard.
    p.set(`payment_intent_data[metadata][item_${i + 1}]`, `${it.qty} × ${it.name}: ${it.description}`.slice(0, 500));
  });
  // Product ids for the Meta Purchase event, read back by /api/purchase.
  const qtyById = {};
  for (const it of items) qtyById[it.id] = (qtyById[it.id] || 0) + it.qty;
  p.set('metadata[items]', Object.entries(qtyById).map(([id, qty]) => `${id}:${qty}`).join(','));
  p.set('payment_intent_data[description]', items.map((it) => `${it.qty}× ${it.name}`).join(', ').slice(0, 1000));

  p.set('shipping_options[0][shipping_rate_data][type]', 'fixed_amount');
  p.set('shipping_options[0][shipping_rate_data][fixed_amount][currency]', 'usd');
  if (shipping) {
    // Address was quoted on our site; lock it so the price can't be used for a farther address.
    const { addr, rate } = shipping;
    p.set('payment_intent_data[shipping][name]', addr.name);
    p.set('payment_intent_data[shipping][address][line1]', addr.street1);
    if (addr.street2) p.set('payment_intent_data[shipping][address][line2]', addr.street2);
    p.set('payment_intent_data[shipping][address][city]', addr.city);
    p.set('payment_intent_data[shipping][address][state]', addr.state);
    p.set('payment_intent_data[shipping][address][postal_code]', addr.zip);
    p.set('payment_intent_data[shipping][address][country]', 'US');
    p.set('payment_intent_data[metadata][shipping_service]', rate.name);
    p.set('shipping_options[0][shipping_rate_data][fixed_amount][amount]', String(rate.cents));
    p.set('shipping_options[0][shipping_rate_data][display_name]', rate.name);
  } else {
    p.set('shipping_address_collection[allowed_countries][0]', 'US');
    p.set('shipping_options[0][shipping_rate_data][fixed_amount][amount]', '0');
    p.set('shipping_options[0][shipping_rate_data][display_name]', Date.now() < PROMO_ENDS ? L.freeShipping : L.freeShippingMin);
  }
  return p;
}

/* ---------- Handlers ---------- */

async function handleRates(body, env) {
  const cart = validateCart(body);
  if (!cart.needsShipping) return json({ free: true, rates: [] });
  const addr = validateAddress(body.address);
  return json({ free: false, rates: await quote(env, cart.items, addr, cart.lang) });
}

async function handleCheckout(body, env, origin) {
  if (!env.STRIPE_SECRET_KEY) return json({ error: 'checkout not configured' }, 503);
  const cart = validateCart(body);

  let shipping = null;
  if (cart.needsShipping) {
    // Re-quote on the server: the browser only says which address and service, never the price.
    const addr = validateAddress(body.shipping?.address);
    const rates = await quote(env, cart.items, addr, cart.lang);
    const rate = rates.find((r) => r.service === body.shipping?.service) || fail('pick a shipping option');
    shipping = { addr, rate };
  }

  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: buildCheckoutParams(cart, origin, shipping),
  });
  const data = await res.json();
  if (!res.ok) {
    console.error('Stripe error', data?.error?.message);
    return json({ error: 'stripe error', detail: data?.error?.message }, 502);
  }
  return json({ url: data.url });
}

const PURCHASE_MAX_AGE = 48 * 3600; // seconds; old thank-you links must not count as new sales

/** Tells the thank-you page whether Stripe says the session is paid. Returns no customer data. */
async function handlePurchase(body, env) {
  const id = String(body?.sessionId ?? '');
  if (!/^cs_(live|test)_\w{10,200}$/.test(id)) fail('bad session id');
  const key = env.STRIPE_READ_KEY || env.STRIPE_SECRET_KEY; // the live secret key is restricted to creating sessions
  if (!key) return json({ error: 'checkout not configured' }, 503);
  const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}`, { headers: { Authorization: `Bearer ${key}` } });
  if (res.status === 404) return json({ paid: false });
  const s = await res.json();
  if (!res.ok) {
    console.error('Stripe error', s?.error?.message);
    return json({ error: 'stripe error' }, 502);
  }
  if (s.payment_status !== 'paid' || Date.now() / 1000 - s.created > PURCHASE_MAX_AGE) return json({ paid: false });
  // What was paid for the products: total minus shipping and tax (discounts are already taken off).
  const cents = s.amount_total - (s.total_details?.amount_shipping || 0) - (s.total_details?.amount_tax || 0);
  const items = (s.metadata?.items || '').split(',').filter(Boolean).map((x) => {
    const [pid, qty] = x.split(':');
    return { id: pid, quantity: Number(qty) };
  });
  return json({ paid: true, value: cents / 100, items });
}

const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json' } });

const ROUTES = { '/api/checkout': handleCheckout, '/api/shipping-rates': handleRates, '/api/purchase': handlePurchase };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/dashboard/')) return handleDashboard(request, env, LOCAL_ZIPS);
    const handler = ROUTES[url.pathname];
    if (!handler) return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return json({ error: 'method not allowed' }, 405);
    let body;
    try { body = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
    try {
      return await handler(body, env, url.origin);
    } catch (e) {
      if (e instanceof BadRequest) return json({ error: e.message }, 400);
      return json({ error: e.message }, e.status || 500);
    }
  },
};
