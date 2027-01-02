/* Lotería Coqueta: config, bilingual text (ES/EN), product data, header/footer, order cart (localStorage). */

const CONFIG = {
  email: 'loteriamexicanacoqueta@gmail.com',
  whatsapp: '19563691781',
  whatsappDisplay: '(956) 369-1781',
  tiktok: 'https://www.tiktok.com/@lotera.coqueta',
  tiktokHandle: '@lotera.coqueta',
};

/* ---------- Language ---------- */
// 1) ?lang=es / ?lang=en in the link (remembered for the next pages), 2) the saved choice,
// 3) English browsers open in English, everyone else in Spanish.
// On reload or back, the saved choice goes first so the ES/EN button isn't undone by the link.
const urlLang = (new URLSearchParams(location.search).get('lang') || '').toLowerCase().match(/^(es|en)\b/)?.[1];
const openedLink = !['reload', 'back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type);
if (urlLang && openedLink) localStorage.setItem('lc_lang', urlLang);
let LANG = localStorage.getItem('lc_lang') || urlLang || (/^en\b/i.test(navigator.language || '') ? 'en' : 'es');
document.documentElement.lang = LANG;

const I18N = {
  es: {
    'announce': '🎉 Oferta de Año Nuevo: envío gratis en kits y ficheros hasta el 10 de enero',
    'nav.home': 'Inicio', 'nav.products': 'Productos', 'nav.contact': 'Contacto',
    'title.home': 'Lotería Coqueta | Ficheros y kits de lotería',
    'title.products': 'Productos | Lotería Coqueta',
    'title.contact': 'Contacto | Lotería Coqueta',

    'price.tbd': 'Precio por confirmar',
    'ship.included': 'Envío gratis hasta el 10 de enero 🎉',
    'ship.tbd': 'Más envío',
    'ship.toFree': 'Agrega {n} más y tu envío es gratis.',
    'price.from': 'Desde',
    'opt.size': 'Tamaño',

    'cart.title': 'Tu pedido', 'cart.emptyTitle': 'Tu pedido está vacío',
    'cart.emptyBody': 'Elige un producto y personalízalo a tu gusto.',
    'cart.browse': 'Ver productos', 'cart.total': 'Total estimado',
    'cart.note': 'Oferta de Año Nuevo: hasta el 10 de enero de 2027, si tu pedido incluye un kit completo o un fichero, todo tu pedido se envía gratis. Las piezas sueltas solas pagan envío. De Peñitas a Mercedes te lo llevamos nosotros, más rápido.',
    'ship.prep': '⏱ Se prepara en 3–5 días hábiles, luego se envía.',
    'cart.view': 'Ver pedido',
    'cart.subtotal': 'Subtotal', 'cart.shipping': 'Envío',
    'ship.title': 'Envío', 'ship.intro': 'Escribe tu dirección para calcular el envío con USPS.',
    'ship.name': 'Nombre completo', 'ship.street1': 'Dirección', 'ship.street2': 'Apto, unidad (opcional)',
    'ship.city': 'Ciudad', 'ship.state': 'Estado', 'ship.zip': 'Código postal',
    'ship.calc': 'Calcular envío', 'ship.calcing': 'Calculando…', 'ship.choose': 'Elige tu envío:',
    'ship.days': 'aprox. {n} días', 'ship.free': '🎉 Envío gratis por Año Nuevo: tu pedido incluye un kit o fichero.',
    'ship.freeShort': 'Gratis', 'ship.pending': 'Por calcular',
    'ship.needRate': 'Calcula y elige tu envío para continuar.',
    'ship.badAddress': 'No encontramos esa dirección. Revísala e intenta de nuevo.',
    'ship.incomplete': 'Completa nombre, dirección, ciudad, estado y código postal.',
    'ship.unavailable': 'No pudimos calcular el envío ahora. Intenta de nuevo o pide por WhatsApp.',
    'opt.dims': 'Medidas', 'size.soon': 'Próximamente',
    'cart.send': 'Pagar ahora', 'cart.orWa': 'Prefiero pedir por WhatsApp',
    'cart.methods': 'Tarjeta · Apple Pay · Google Pay · Cash App Pay',
    'cart.terms': 'Al pagar aceptas nuestros <a href="legal.html#terminos" class="underline">Términos</a> y la política de <a href="legal.html#devoluciones" class="underline">Devoluciones</a>.',
    'legal.privacy': 'Privacidad', 'legal.terms': 'Términos de venta', 'legal.shipping': 'Envíos', 'legal.returns': 'Devoluciones y reembolsos',
    'cart.paying': 'Abriendo el pago…',
    'cart.payError': 'El pago en línea no está disponible en este momento. Envía tu pedido por WhatsApp y te mandamos el link de pago.', 'cart.remove': 'Quitar',
    'cart.tbd': '+ {n} artículo(s) con precio por confirmar',

    'footer.tagline': 'Accesorios de lotería en tus colores y diseños favoritos.',
    'footer.explore': 'Explora', 'footer.contact': 'Contáctanos',

    'opt.design': 'Diseño', 'opt.color': 'Color', 'opt.coins': 'Organizador de monedas',
    'opt.notes': 'Notas', 'opt.optional': '(opcional)',
    'opt.extra': 'Fichas extra', 'opt.extraAdd': 'Fichas magnéticas extra', 'opt.extraNote': 'En paquetes de 100, {price} cada uno. Para que alcancen para más jugadores.', 'opt.extraShort': '+{n} fichas extra (no caben en el bote)',
    'opt.extraFit': '⚠ Ojo: el bote fichero solo tiene espacio para 100 fichas. Las fichas extra no caben adentro y te llegan aparte.',
    'opt.notesPh': 'Ej. es para regalo, fecha que lo necesitas, etc.',
    'opt.add': 'Agregar al pedido', 'opt.added': '¡Agregado a tu pedido! ✿',
    'opt.back': '← Todos los productos', 'opt.includes': 'Incluye',
    'opt.colorNote': 'Las fotos de color muestran el diseño Sakura. Todos los diseños vienen en los 8 colores.',
    'coins.label': 'Monedas', 'coins.mix': 'Mixto', 'coins.onlyQ': 'Solo quarters', 'coins.onlyD': 'Solo dimes',
    'coins.usd': 'Dólares (EE. UU.)', 'coins.mxn': 'Pesos mexicanos', 'coins.pesos': 'Pesos MX',
    'coins.q7': '8 quarters, cada uno en su lugar', 'coins.soon': 'Próximamente', 'coins.mxnMix': '2 de cada: $1 · $2 · $5 · $10',
    'coins.p1': '$1 peso', 'coins.p2': '$2 pesos', 'coins.p5': '$5 pesos', 'coins.p10': '$10 pesos',
    'coins.onlyN': 'Solo nickels', 'coins.custom': 'Personalizado', 'coins.customNote': 'Tú eliges las 8 columnas',
    'coins.all8': 'Las 8 columnas', 'coins.left': 'Columnas por asignar: {n}',
    'coins.done': '¡Listo! {n} de {n} columnas', 'coins.over': 'Son solo 8 columnas',
    'coins.q': 'Quarters (25¢)', 'coins.d': 'Dimes (10¢)', 'coins.n': 'Nickels (5¢)',
    'coins.needs8': 'Asigna las 8 columnas del organizador para continuar.',

    'hero.badge': '8 colores · Diseños coquetos',
    'hero.t1': 'La lotería de siempre,', 'hero.t2': 'bien coqueta.',
    'hero.body': 'Ficheros con organizador de monedas, fichas magnéticas y kits completos a juego. Elige tu diseño, tu color y cómo guardas tus monedas.',
    'hero.cta': 'Ver productos', 'hero.how': 'Cómo funciona', 'hero.colors': '8 colores disponibles',
    'hero.cardPrice': '$39.99 USD · envío gratis 🎉', 'stock.out': 'Agotado', 'stock.outNote': 'El kit completo está agotado por ahora. Puedes armar tu set con el fichero y las piezas sueltas.',
    'hero.rgv': '🚗 Entrega local más rápida de Peñitas a Mercedes (McAllen, Edinburg, Weslaco y más)',
    'home.kicker': '¡Corre y se va!', 'home.products': 'Nuestros productos', 'home.all': 'Ver todos los productos',
    'home.piecesTitle': 'También por pieza', 'home.piecesBody': 'Cada pieza del kit se vende por separado.',
    'how.title': 'Cómo funciona el fichero',
    'how.body': 'Todo en un solo bote: tus monedas arriba, tus fichas abajo y la palita siempre a la mano.',
    'how.1t': 'Organizador de monedas', 'how.1b': 'Nuevo organizador con un lugar a la medida para cada moneda. Elige mixto (4 quarters, 3 dimes, 2 nickels), 8 quarters o pesos mexicanos (2 de $1, $2, $5 y $10).',
    'how.2t': 'Fichas magnéticas', 'how.2b': 'Debajo del organizador hay espacio para tus 100 fichas, listas para marcar tus cartas.',
    'how.3t': 'Palita magnética', 'how.3b': 'Sale de la base del bote y levanta las fichas de tu tabla en un solo movimiento.',
    'designs.title': 'Colecciones', 'designs.body': 'Dos líneas de diseños en relieve, todas en los 8 colores. ¿Prefieres algo sencillo? También hay liso.',
    'line.jardin': 'Colección Jardín', 'line.jardinNote': 'Flores en relieve para la mesa más coqueta.',
    'line.raices': 'Colección Raíces', 'line.raicesNote': 'Mandalas y patrones aztecas, con el alma de nuestra tradición.',
    'line.soon': 'Pronto', 'line.plain': 'Liso: limpio y sencillo, sin diseño (piezas sueltas).',
    'colors.title': 'Tu color favorito', 'colors.body': 'Todos los productos y diseños vienen en estos 8 colores.',
    'tt.title': 'Míranos en TikTok', 'tt.body': 'Lanzamientos, colores nuevos y diseños que vienen en camino.', 'tt.cta': 'Seguir en TikTok',

    'shop.kicker': 'La tienda', 'shop.title': 'Productos',
    'shop.body': 'Elige un producto para escoger tu diseño, color y más.',
    'shop.sets': 'Kits y ficheros', 'shop.pieces': 'Piezas sueltas',
    'special.title': '¿Buscas algo especial?', 'special.body': 'Pedidos para regalo, colores combinados o diseños especiales: escríbenos y lo vemos.',
    'special.cta': 'Escríbenos por WhatsApp',

    'c.kicker': 'Platiquemos', 'c.title': 'Contacto',
    'c.body': 'Pedidos, preguntas o una idea de diseño especial. Te respondemos lo antes posible.',
    'c.name': 'Nombre', 'c.phone': 'Teléfono', 'c.email': 'Correo electrónico', 'c.city': 'Ciudad y estado para el envío',
    'c.cityPh': 'Ej. Houston, TX', 'c.msg': 'Mensaje', 'c.msgPh': '¿En qué te ayudamos?',
    'c.sendWa': 'Enviar por WhatsApp', 'c.sendMail': 'Enviar por correo',
    'c.sent': 'Se abrió tu app con el mensaje listo. Solo dale enviar.',
    'c.edit': 'Editar', 'c.find': 'Encuéntranos',
    'c.howTitle': 'Pedidos por WhatsApp',
    'c.how1': '<b>1.</b> ¿Prefieres no pagar en línea? Arma tu pedido y envíalo desde aquí.',
    'c.how2': '<b>2.</b> Te confirmamos el envío y te mandamos tu link de pago.',
    'c.how3': '<b>3.</b> Preparamos tu pedido y te lo mandamos.',

    'msg.hi': '¡Hola Lotería Coqueta!', 'msg.order': 'PEDIDO', 'msg.each': 'c/u', 'msg.total': 'Total estimado',
    'msg.name': 'Nombre', 'msg.email': 'Correo', 'msg.phone': 'Teléfono', 'msg.ship': 'Envío a', 'msg.notes': 'Notas',
    'msg.subjOrder': 'Pedido de {name}', 'msg.subjMsg': 'Mensaje de {name}',
  },
  en: {
    'announce': '🎉 New Year offer: free shipping on kits & ficheros through January 10',
    'nav.home': 'Home', 'nav.products': 'Shop', 'nav.contact': 'Contact',
    'title.home': 'Lotería Coqueta | Lotería ficheros and kits',
    'title.products': 'Shop | Lotería Coqueta',
    'title.contact': 'Contact | Lotería Coqueta',

    'price.tbd': 'Price coming soon',
    'ship.included': 'Free shipping through January 10 🎉',
    'ship.tbd': 'Plus shipping',
    'ship.toFree': 'Add {n} more and shipping is free.',
    'price.from': 'From',
    'opt.size': 'Size',

    'cart.title': 'Your order', 'cart.emptyTitle': 'Your order is empty',
    'cart.emptyBody': 'Pick a product and make it yours.',
    'cart.browse': 'Shop products', 'cart.total': 'Estimated total',
    'cart.note': 'New Year offer: through January 10, 2027, if your order includes a complete kit or a fichero, your whole order ships free. Loose pieces on their own pay shipping. From Peñitas to Mercedes we deliver it ourselves, faster.',
    'ship.prep': '⏱ Ready in 3–5 business days, then it ships.',
    'cart.view': 'View order',
    'cart.subtotal': 'Subtotal', 'cart.shipping': 'Shipping',
    'ship.title': 'Shipping', 'ship.intro': 'Enter your address to get USPS shipping prices.',
    'ship.name': 'Full name', 'ship.street1': 'Street address', 'ship.street2': 'Apt, unit (optional)',
    'ship.city': 'City', 'ship.state': 'State', 'ship.zip': 'ZIP code',
    'ship.calc': 'Get shipping price', 'ship.calcing': 'Checking…', 'ship.choose': 'Choose shipping:',
    'ship.days': 'about {n} days', 'ship.free': '🎉 Free New Year shipping: your order includes a kit or fichero.',
    'ship.freeShort': 'Free', 'ship.pending': 'Not calculated yet',
    'ship.needRate': 'Get and choose a shipping option to continue.',
    'ship.badAddress': "We couldn't find that address. Please check it and try again.",
    'ship.incomplete': 'Fill in name, street, city, state and ZIP.',
    'ship.unavailable': "We couldn't get shipping prices right now. Try again or order on WhatsApp.",
    'opt.dims': 'Dimensions', 'size.soon': 'Coming soon',
    'cart.send': 'Pay now', 'cart.orWa': "I'd rather order on WhatsApp",
    'cart.methods': 'Card · Apple Pay · Google Pay · Cash App Pay',
    'cart.terms': 'By paying you agree to our <a href="legal.html#terminos" class="underline">Terms</a> and <a href="legal.html#devoluciones" class="underline">Returns</a> policy.',
    'legal.privacy': 'Privacy', 'legal.terms': 'Terms of sale', 'legal.shipping': 'Shipping', 'legal.returns': 'Returns & refunds',
    'cart.paying': 'Opening checkout…',
    'cart.payError': "Online payment isn't available right now. Send your order on WhatsApp and we'll text you a payment link.", 'cart.remove': 'Remove',
    'cart.tbd': '+ {n} item(s) with price to be confirmed',

    'footer.tagline': 'Lotería accessories in your favorite colors and designs.',
    'footer.explore': 'Explore', 'footer.contact': 'Contact us',

    'opt.design': 'Design', 'opt.color': 'Color', 'opt.coins': 'Coin organizer',
    'opt.notes': 'Notes', 'opt.optional': '(optional)',
    'opt.extra': 'Extra tokens', 'opt.extraAdd': 'Extra magnetic tokens', 'opt.extraNote': 'In packs of 100, {price} each. So there are enough for more players.', 'opt.extraShort': "+{n} extra tokens (don't fit in the canister)",
    'opt.extraFit': "⚠ Heads up: the fichero canister only holds 100 tokens. Extra tokens don't fit inside and come separately.",
    'opt.notesPh': "E.g. it's a gift, the date you need it, etc.",
    'opt.add': 'Add to order', 'opt.added': 'Added to your order! ✿',
    'opt.back': '← All products', 'opt.includes': "What's included",
    'opt.colorNote': 'Color photos show the Sakura design. Every design comes in all 8 colors.',
    'coins.label': 'Coins', 'coins.mix': 'Mixed', 'coins.onlyQ': 'Quarters only', 'coins.onlyD': 'Dimes only',
    'coins.usd': 'US dollars', 'coins.mxn': 'Mexican pesos', 'coins.pesos': 'MX pesos',
    'coins.q7': '8 quarters, each in its own spot', 'coins.soon': 'Coming soon', 'coins.mxnMix': '2 of each: $1 · $2 · $5 · $10',
    'coins.p1': '$1 peso', 'coins.p2': '$2 pesos', 'coins.p5': '$5 pesos', 'coins.p10': '$10 pesos',
    'coins.onlyN': 'Nickels only', 'coins.custom': 'Custom', 'coins.customNote': 'You pick all 8 columns',
    'coins.all8': 'All 8 columns', 'coins.left': 'Columns left to assign: {n}',
    'coins.done': 'All set! {n} of {n} columns', 'coins.over': 'There are only 8 columns',
    'coins.q': 'Quarters (25¢)', 'coins.d': 'Dimes (10¢)', 'coins.n': 'Nickels (5¢)',
    'coins.needs8': 'Assign all 8 organizer columns to continue.',

    'hero.badge': '8 colors · Cute designs',
    'hero.rgv': '🚗 Faster local delivery from Peñitas to Mercedes (McAllen, Edinburg, Weslaco and more)',
    'hero.t1': 'The lotería you love,', 'hero.t2': 'made coqueta.',
    'hero.body': 'Token canisters with coin organizers, magnetic tokens and full matching kits. Choose your design, your color and how you store your coins.',
    'hero.cta': 'Shop now', 'hero.how': 'How it works', 'hero.colors': '8 colors available',
    'hero.cardPrice': '$39.99 USD · free shipping 🎉', 'stock.out': 'Sold out', 'stock.outNote': 'The complete kit is sold out for now. You can build your set with the fichero and the loose pieces.',
    'home.kicker': '¡Corre y se va!', 'home.products': 'Our products', 'home.all': 'See all products',
    'home.piecesTitle': 'Also sold by the piece', 'home.piecesBody': 'Every piece in the kit is sold separately.',
    'how.title': 'How the fichero works',
    'how.body': 'All in one canister: coins on top, tokens below, and the scoop always within reach.',
    'how.1t': 'Coin organizer', 'how.1b': 'New organizer with a made-to-fit spot for every coin. Choose mixed (4 quarters, 3 dimes, 2 nickels), 8 quarters, or Mexican pesos (2 each of $1, $2, $5 and $10).',
    'how.2t': 'Magnetic tokens', 'how.2b': 'Under the organizer there’s room for your 100 tokens, ready to mark your cards.',
    'how.3t': 'Magnetic scoop', 'how.3b': 'It slides out of the base and picks every token off your board in one sweep.',
    'designs.title': 'Collections', 'designs.body': 'Two lines of embossed designs, all in the 8 colors. Prefer something simple? Plain is an option too.',
    'line.jardin': 'Jardín Collection', 'line.jardinNote': 'Embossed flowers for the cutest table.',
    'line.raices': 'Raíces Collection', 'line.raicesNote': 'Mandalas and Aztec patterns, rooted in our tradition.',
    'line.soon': 'Soon', 'line.plain': 'Plain: clean and simple, no design (individual pieces).',
    'colors.title': 'Your favorite color', 'colors.body': 'Every product and design comes in these 8 colors.',
    'tt.title': 'Watch us on TikTok', 'tt.body': 'New drops, new colors and designs on the way.', 'tt.cta': 'Follow on TikTok',

    'shop.kicker': 'The shop', 'shop.title': 'Products',
    'shop.body': 'Pick a product to choose your design, color and more.',
    'shop.sets': 'Kits & ficheros', 'shop.pieces': 'Individual pieces',
    'special.title': 'Looking for something special?', 'special.body': 'Gift orders, mixed colors or a special design: message us and we’ll make it happen.',
    'special.cta': 'Message us on WhatsApp',

    'c.kicker': "Let's talk", 'c.title': 'Contact',
    'c.body': 'Orders, questions or a special design idea. We’ll get back to you as soon as we can.',
    'c.name': 'Name', 'c.phone': 'Phone', 'c.email': 'Email', 'c.city': 'City and state for shipping',
    'c.cityPh': 'E.g. Houston, TX', 'c.msg': 'Message', 'c.msgPh': 'How can we help?',
    'c.sendWa': 'Send via WhatsApp', 'c.sendMail': 'Send by email',
    'c.sent': 'Your app opened with the message ready. Just hit send.',
    'c.edit': 'Edit', 'c.find': 'Find us',
    'c.howTitle': 'Ordering on WhatsApp',
    'c.how1': "<b>1.</b> Rather not pay online? Build your order and send it from here.",
    'c.how2': '<b>2.</b> We confirm shipping and text you a payment link.',
    'c.how3': '<b>3.</b> We prepare your order and ship it to you.',

    'msg.hi': 'Hi Lotería Coqueta!', 'msg.order': 'ORDER', 'msg.each': 'each', 'msg.total': 'Estimated total',
    'msg.name': 'Name', 'msg.email': 'Email', 'msg.phone': 'Phone', 'msg.ship': 'Ship to', 'msg.notes': 'Notes',
    'msg.subjOrder': 'Order from {name}', 'msg.subjMsg': 'Message from {name}',
  },
};

const t = (key, vars) => {
  let s = I18N[LANG][key] ?? I18N.es[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
};
const L = (o) => (o == null || typeof o === 'string' ? o : o[LANG] ?? o.es);

const langListeners = [];
function onLang(fn) { langListeners.push(fn); fn(); }

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  const titleKey = document.body.dataset.title;
  if (titleKey) document.title = t(titleKey);
}

function setLang(lang) {
  LANG = lang;
  localStorage.setItem('lc_lang', lang);
  document.documentElement.lang = lang;
  renderHeader(); renderFooter(); renderCartCount(); renderCartDrawerShell(); renderCartDrawer();
  renderCartCount();
  applyI18n();
  langListeners.forEach((fn) => fn());
}

/* ---------- Catalog ---------- */
const COLORS = [
  { id: 'rosa-bebe', name: { es: 'Rosa bebé', en: 'Baby pink' }, hex: '#F4A9C4' },
  { id: 'morado', name: { es: 'Morado', en: 'Purple' }, hex: '#9B5DE5' },
  { id: 'verde', name: { es: 'Verde neón', en: 'Neon green' }, hex: '#3DBE4E' },
  { id: 'celeste-turquesa', name: { es: 'Celeste turquesa', en: 'Turquoise' }, hex: '#2EC4D6' },
  { id: 'verde-agua', name: { es: 'Verde agua', en: 'Teal' }, hex: '#1A9A86' },
  { id: 'rojo', name: { es: 'Rojo', en: 'Red' }, hex: '#E63131' },
  { id: 'amarillo', name: { es: 'Amarillo', en: 'Yellow' }, hex: '#F7D23A' },
  { id: 'azul', name: { es: 'Azul', en: 'Blue' }, hex: '#2F6FE0' },
];

// Design lines: Jardín (floral) and Raíces (mandala / Aztec). Liso has no line.
// To launch Rosas or Azteca: set available: true here AND add it to the worker's DESIGNS + CATALOG designs.
const LINES = [
  { id: 'jardin', image: 'assets/piezas/fichero/sakura/rosa-bebe.jpg' },
  { id: 'raices', image: 'assets/piezas/fichero/mandala/morado.jpg' },
];
const DESIGNS = [
  { id: 'sakura', line: 'jardin', name: 'Sakura', note: { es: 'Flores de cerezo en relieve', en: 'Embossed cherry blossoms' }, available: true },
  { id: 'rosas', line: 'jardin', name: { es: 'Rosas', en: 'Roses' }, note: { es: 'Rosas en relieve · Pronto', en: 'Embossed roses · Coming soon' }, available: false },
  { id: 'mandala', line: 'raices', name: 'Mandala', note: { es: 'Encaje y mandalas finos', en: 'Fine lace and mandalas' }, available: true },
  { id: 'azteca', line: 'raices', name: { es: 'Azteca', en: 'Aztec' }, note: { es: 'Patrón azteca en relieve · Pronto', en: 'Embossed Aztec pattern · Coming soon' }, available: false },
  { id: 'liso', name: { es: 'Liso', en: 'Plain' }, note: { es: 'Limpio y sencillo, sin diseño', en: 'Clean and simple, no design' }, available: true },
];

// Each option has its own organizer layout, with a made-to-fit spot per coin: Mixto 4Q/3D/2N (9),
// quarters only (8), pesos Mixto 2/2/2/2 (8). The column count is whatever the option's mix adds up to.
// US: q = quarters, d = dimes, n = nickels. MX: p1/p2/p5/p10 = $1/$2/$5/$10 pesos.
const COIN_SETS = {
  usd: { label: 'coins.usd', coins: [['q', 'coins.q', '25¢'], ['d', 'coins.d', '10¢'], ['n', 'coins.n', '5¢']] },
  mxn: { label: 'coins.mxn', coins: [['p1', 'coins.p1', '$1'], ['p2', 'coins.p2', '$2'], ['p5', 'coins.p5', '$5'], ['p10', 'coins.p10', '$10']] },
};
// Offered today: Mixto and quarters only (US), Mixto (pesos). The rest are kept, hidden, to bring back later.
const COIN_PRESETS = [
  { id: 'mixto', cur: 'usd', label: 'coins.mix', mix: { q: 4, d: 3, n: 2 } },
  { id: 'quarters', cur: 'usd', label: 'coins.onlyQ', mix: { q: 8, d: 0, n: 0 } },
  { id: 'dimes', cur: 'usd', label: 'coins.onlyD', mix: { q: 0, d: 8, n: 0 }, hidden: true },
  { id: 'nickels', cur: 'usd', label: 'coins.onlyN', mix: { q: 0, d: 0, n: 8 }, hidden: true },
  { id: 'custom', cur: 'usd', label: 'coins.custom', hidden: true },
  { id: 'mixto-mxn', cur: 'mxn', label: 'coins.mix', mix: { p1: 2, p2: 2, p5: 2, p10: 2 } },
  { id: 'custom-mxn', cur: 'mxn', label: 'coins.custom', hidden: true },
];
const coinPreset = (id) => COIN_PRESETS.find((p) => p.id === id) || COIN_PRESETS[0];
const coinCols = () => 8; // only used by the hidden custom builder
const mixSum = (m) => Object.values(m).reduce((a, b) => a + b, 0);
const mixFits = (m) => mixSum(m) <= coinCols(m);
const mixValid = (m) => mixSum(m) === coinCols(m);
const mixText = (m) => ('q' in m
  ? [m.q && `${m.q} quarters`, m.d && `${m.d} dimes`, m.n && `${m.n} nickels`]
  : COIN_SETS.mxn.coins.map(([k, , abbr]) => m[k] && `${m[k]}×${abbr}`)).filter(Boolean).join(' · ');
const coinsText = (c) => {
  const p = coinPreset(c.preset);
  return `${p.cur === 'mxn' ? t('coins.pesos') + ' · ' : ''}${t(p.label)} (${mixText(c.mix)})`;
};

const PRODUCTS = [
  {
    id: 'kit-completo', num: 2, group: 'sets', price: 89.99, shipIncluded: true, designs: ['sakura', 'rosas', 'mandala', 'azteca'], /* no Liso, same as the fichero */ // to pause it: soldOut: true here and in the worker CATALOG
    card: { es: 'El Kit Completo', en: 'The Complete Kit' },
    name: { es: 'Kit completo', en: 'Complete kit' },
    image: 'assets/kit-sakura-rosa.jpg',
    short: { es: 'Las 7 piezas a juego para tu noche de lotería. Envío gratis por Año Nuevo.', en: 'All 7 matching pieces for lotería night. Free New Year shipping.' },
    description: {
      es: 'Todo lo que necesitas para jugar con estilo, en un solo diseño y color: el fichero completo más las piezas a juego para tus cartas, tu bebida, tus botanas y tu bolsa.',
      en: 'Everything you need to play in style, in one design and color: the full fichero plus matching pieces for your cards, your drink, your snacks and your purse.',
    },
    includes: {
      es: ['Caja para cartas', 'El fichero: bote, palita magnética, 100 fichas y organizador de monedas', 'Porta bebida para lata', 'Contenedor para snacks', 'Contenedor chico para desinfectante', 'Colgador de bolsa para la mesa', 'Llavero abre latas'],
      en: ['Card box', 'The fichero: canister, magnetic scoop, 100 tokens and coin organizer', 'Soda can holder', 'Snack container', 'Small hand sanitizer holder', 'Table purse hook', 'Keychain can opener'],
    },
    coins: true,
  },
  {
    id: 'fichero', num: 1, group: 'sets', price: 39.99, shipIncluded: true, designs: ['sakura', 'rosas', 'mandala', 'azteca'], /* no Liso/Plain fichero (worker CATALOG: only the available ones) */ dims: { cyl: [114, 127], extra: 170 },
    card: { es: 'El Fichero', en: 'The Fichero' },
    name: { es: 'Fichero', en: 'Fichero (token canister)' },
    image: 'assets/piezas/fichero/sakura/rosa-bebe.jpg',
    photoDesigns: ['sakura', 'mandala'], // own photos per design: assets/piezas/fichero/<design>/<color id or photo id>.jpg
    photos: [ // detail photos, shown after the 8 colors
      { id: 'bote', name: { es: 'El bote', en: 'The canister' } },
      { id: 'en-mano', name: { es: 'El fichero en la mano', en: 'The fichero in hand' } },
      { id: 'tapa', name: { es: 'La tapa', en: 'The lid' } },
      { id: 'palita-fichas', name: { es: 'La palita y las fichas', en: 'The scoop and tokens' } },
      { id: 'fichas', name: { es: 'Las fichas', en: 'The tokens' } },
    ],
    short: { es: 'Bote, 100 fichas, palita magnética y organizador de monedas. Envío gratis por Año Nuevo.', en: 'Canister, 100 tokens, magnetic scoop and coin organizer. Free New Year shipping.' },
    description: {
      es: 'El corazón de la lotería coqueta. Un bote cilíndrico con organizador de monedas arriba y espacio abajo para tus fichas magnéticas. La palita magnética sale de la base y levanta las fichas sin batallar.',
      en: 'The heart of lotería coqueta. A canister with a coin organizer on top and room below for your magnetic tokens. The magnetic scoop slides out of the base and picks up tokens with no fuss.',
    },
    includes: { es: ['Bote fichero', '100 fichas magnéticas', 'Palita magnética', 'Organizador de monedas'], en: ['Canister', '100 magnetic tokens', 'Magnetic scoop', 'Coin organizer'] },
    coins: true,
    extraFichas: 9.99, // optional add-on: +100 magnetic tokens (worker CATALOG fichero.extra)
  },
  {
    id: 'caja-cartas', num: 3, group: 'pieces', price: 14.99,
    sizes: [
      { id: 'chica', name: { es: 'Chica', en: 'Small' }, price: 14.99, dims: { box: [150, 130, 65] } },
      { id: 'grande', name: { es: 'Grande', en: 'Large' }, price: 14.99, available: false },
    ],
    card: { es: 'La Caja', en: 'The Card Box' }, name: { es: 'Caja para cartas', en: 'Card box' },
    image: 'assets/piezas/caja-cartas/rosa-bebe.jpg',
    short: { es: 'Caja con tapa para guardar tus tablas y cartas.', en: 'Lidded box to keep your boards and cards.' },
    description: { es: 'Caja con tapa para guardar tus tablas y tu baraja de lotería, con el diseño en relieve en la tapa y los costados. El tamaño grande viene pronto.', en: 'A lidded box for your lotería boards and deck, with the design embossed on the lid and sides. The large size is coming soon.' },
  },
  {
    id: 'porta-bebida', num: 4, group: 'pieces', price: 15.99, dims: { cyl: [80, 130] },
    card: { es: 'El Porta Bebida', en: 'The Can Holder' }, name: { es: 'Porta bebida', en: 'Can holder' },
    image: 'assets/piezas/porta-bebida/rosa-bebe.jpg',
    short: { es: 'Para tu lata de soda, con asa.', en: 'For your soda can, with a handle.' },
    description: { es: 'Porta bebida con asa para tu lata de soda, a juego con el resto de tu set.', en: 'A can holder with a handle for your soda, matching the rest of your set.' },
  },
  {
    id: 'contenedor-snacks', num: 5, group: 'pieces', price: 6.99, dims: { cyl: [89, 63] },
    card: { es: 'Las Botanas', en: 'The Snack Box' }, name: { es: 'Contenedor para snacks', en: 'Snack container' },
    image: 'assets/piezas/contenedor-snacks/rosa-bebe.jpg',
    short: { es: 'Contenedor redondo con tapa para tus botanas.', en: 'Round lidded container for your snacks.' },
    description: { es: 'Contenedor redondo con tapa para tener tus botanas a la mano mientras juegas. Úsalo con botanas en su bolsita o empaque, o ponle una bolsita o servilleta adentro.', en: 'A round lidded container to keep your snacks handy while you play. Use it with snacks in their bag or wrapper, or line it with a small bag or napkin.' },
  },
  {
    id: 'porta-desinfectante', num: 6, group: 'pieces', price: 5.99, dims: { box: [54, 52, 35] },
    card: { es: 'El Desinfectante', en: 'The Sanitizer' }, name: { es: 'Porta desinfectante', en: 'Hand sanitizer holder' },
    image: 'assets/piezas/porta-desinfectante/rosa-bebe.jpg',
    short: { es: 'Contenedor chico para tu gel antibacterial.', en: 'Small holder for your hand sanitizer.' },
    description: { es: 'Contenedor chico para tener tu desinfectante de manos a la mano en la mesa.', en: 'A small holder to keep your hand sanitizer within reach at the table.' },
  },
  {
    id: 'colgador-bolsa', num: 7, group: 'pieces', price: 5.99,
    card: { es: 'El Colgador', en: 'The Purse Hook' }, name: { es: 'Colgador de bolsa', en: 'Purse hook' },
    image: 'assets/piezas/colgador-bolsa/rosa-bebe.jpg',
    short: { es: 'Cuelga tu bolsa de la mesa mientras juegas.', en: 'Hang your purse off the table while you play.' },
    description: { es: 'Colgador para la orilla de la mesa: tu bolsa queda cerca y fuera del piso.', en: 'Hooks onto the table edge so your purse stays close and off the floor.' },
  },
  {
    id: 'abre-latas', num: 8, group: 'pieces', price: 5.99, dims: { cyl: [52, 7.1] },
    card: { es: 'El Abre Latas', en: 'The Can Opener' }, name: { es: 'Llavero abre latas', en: 'Keychain can opener' },
    image: 'assets/piezas/abre-latas/rosa-bebe.jpg',
    short: { es: 'Llavero de flor para abrir tu lata sin lastimarte las uñas.', en: 'Flower keychain that opens your can without ruining your nails.' },
    description: { es: 'Llavero abre latas a juego: ábrete la soda sin lastimarte las uñas y tráelo siempre con tus llaves.', en: 'A matching keychain can opener: open your soda without ruining your nails and keep it on your keys.' },
  },
  {
    // Loose pack of 100 tokens, same price as the fichero add-on. Photos per design and color.
    id: 'fichas', num: 9, group: 'pieces', price: 9.99, designs: ['sakura', 'mandala'],
    card: { es: 'Las Fichas', en: 'The Tokens' }, name: { es: 'Fichas magnéticas (100)', en: 'Magnetic tokens (100)' },
    image: 'assets/piezas/fichas/sakura/rosa-bebe.jpg',
    photoDesigns: ['sakura', 'mandala'], // own photos per design: assets/piezas/fichas/<design>/<color id>.jpg
    short: { es: 'Paquete de 100 fichas magnéticas en tu diseño y color.', en: 'A pack of 100 magnetic tokens in your design and color.' },
    description: { es: 'Paquete de 100 fichas magnéticas, para reponer las tuyas o para que alcancen para más jugadores. Funcionan con la palita magnética del fichero. Ojo: el bote fichero solo tiene espacio para 100 fichas.', en: 'A pack of 100 magnetic tokens, to replace yours or so there are enough for more players. They work with the fichero’s magnetic scoop. Heads up: the fichero canister only holds 100 tokens.' },
    includes: { es: ['100 fichas magnéticas'], en: ['100 magnetic tokens'] },
  },
];

// Per-color photos of each piece (Sakura design), in assets/piezas/<product id>/<color id>.jpg.
// Products with photoDesigns have their own photos per design, in assets/piezas/<product id>/<design>/.
// Products or colors without one fall back to the kit photo in that color.
const ALL_COLORS = COLORS.map((c) => c.id);
const COLOR_PHOTOS = {
  'fichero': ALL_COLORS, 'porta-bebida': ALL_COLORS, 'contenedor-snacks': ALL_COLORS, 'abre-latas': ALL_COLORS,
  'caja-cartas': ALL_COLORS, 'porta-desinfectante': ALL_COLORS, 'colgador-bolsa': ALL_COLORS.filter((c) => c !== 'verde'),
  'fichas': ALL_COLORS,
};
const hasColorPhoto = (p, c) => !!COLOR_PHOTOS[p.id]?.includes(c);
const photoDir = (p, d) => `assets/piezas/${p.id}/${p.photoDesigns ? (p.photoDesigns.includes(d) ? d : p.photoDesigns[0]) + '/' : ''}`;
const colorPhoto = (p, c, d) => (hasColorPhoto(p, c) ? `${photoDir(p, d)}${c}.jpg` : `assets/colores/${c}.jpg`);
const itemPhoto = (i) => { const p = productById(i.productId); return hasColorPhoto(p, i.color) ? colorPhoto(p, i.color, i.design) : p.image; };

// New Year shipping promo. Through Jan 10 2027 (Central Time): any order with a kit or fichero ships free.
// From Jan 11 2027: free shipping on orders of $65 or more. The worker applies the same rule.
const PROMO_ENDS = Date.parse('2027-01-11T06:00:00Z'); // same date in src/worker.js
const FREE_SHIP_MIN = 65;
const PROMO = Date.now() < PROMO_ENDS;
if (PROMO) { // a page left open when the promo ends reloads itself with the normal messages
  const check = () => Date.now() >= PROMO_ENDS && location.reload();
  setTimeout(check, PROMO_ENDS - Date.now() + 1000);
  document.addEventListener('visibilitychange', check);
} else {
  Object.assign(I18N.es, {
    'announce': 'Envío gratis en pedidos de $65 o más · Enviamos a todo EE. UU.',
    'ship.included': 'Envío gratis', 'ship.tbd': 'Envío gratis en pedidos de $65 o más',
    'hero.cardPrice': '$39.99 USD',
    'cart.note': 'Envío gratis en pedidos de $65 o más. De Peñitas a Mercedes te lo llevamos nosotros, más rápido.',
    'ship.free': '✿ Envío gratis: tu pedido es de $65 o más.',
  });
  Object.assign(I18N.en, {
    'announce': 'Free shipping on orders of $65 or more · We ship anywhere in the US',
    'ship.included': 'Free shipping', 'ship.tbd': 'Free shipping on orders of $65+',
    'hero.cardPrice': '$39.99 USD',
    'cart.note': 'Free shipping on orders of $65 or more. From Peñitas to Mercedes we deliver it ourselves, faster.',
    'ship.free': '✿ Free shipping: your order is $65 or more.',
  });
  const kit = PRODUCTS.find((p) => p.id === 'kit-completo'), fichero = PRODUCTS.find((p) => p.id === 'fichero');
  kit.short = { es: 'Las 7 piezas a juego para tu noche de lotería. Envío gratis.', en: 'All 7 matching pieces for lotería night. Free shipping.' };
  fichero.short = { es: 'Bote, 100 fichas, palita magnética y organizador de monedas.', en: 'Canister, 100 tokens, magnetic scoop and coin organizer.' };
  for (const p of PRODUCTS) p.shipIncluded = (p.price ?? 0) >= FREE_SHIP_MIN;
}

// High-demand Christmas notice: no guaranteed delivery by Christmas for new orders, closed Dec 25.
// Turns itself off after Dec 25 2026 (Texas time). The worker shows the same note at checkout.
const RUSH = Date.now() < Date.parse('2026-12-26T06:00:00Z');
if (RUSH) {
  Object.assign(I18N.es, {
    'announce': '🎄 Por alta demanda, ya no garantizamos entrega antes de Navidad en pedidos nuevos (en el Valle es más probable) · Cerrado el 25 de dic.',
    'ship.prep': '⏱ Por alta demanda, tu pedido puede tardar más de lo normal y no garantizamos que llegue antes de Navidad. De Peñitas a Mercedes es más probable porque lo entregamos nosotros. Cerrado el 25 de dic.',
  });
  Object.assign(I18N.en, {
    'announce': '🎄 Due to high demand, new orders are no longer guaranteed to arrive by Christmas (more likely in the Valley) · Closed Dec 25',
    'ship.prep': "⏱ Due to high demand, your order may take longer than usual and we can't guarantee it arrives by Christmas. From Peñitas to Mercedes it's more likely, since we deliver it ourselves. Closed Dec 25.",
  });
}

const money = (n) => (n == null ? t('price.tbd') : '$' + (Number.isInteger(Math.round(n * 100) / 100) ? Math.round(n) : n.toFixed(2)) + ' USD');
const availableSizes = (p) => (p.sizes || []).filter((s) => s.available !== false);
const priceLabel = (p) => (availableSizes(p).length > 1 ? `${t('price.from')} ${money(Math.min(...availableSizes(p).map((s) => s.price)))}` : money(availableSizes(p)[0]?.price ?? p.price));

// "Ø 80 × 130 mm (3.1 × 5.1 in)" etc.
function dimsText(d) {
  if (!d) return '';
  const inch = (mm) => (mm / 25.4).toFixed(1);
  if (d.cyl) {
    const [dia, h] = d.cyl;
    const tall = LANG === 'en' ? 'tall' : 'de alto';
    let s = `Ø ${dia} mm × ${h} mm ${tall} (Ø ${inch(dia)} × ${inch(h)} in)`;
    if (d.extra) s += LANG === 'en' ? `; ${d.extra} mm (${inch(d.extra)} in) with the scoop` : `; ${d.extra} mm (${inch(d.extra)} in) con la palita`;
    return s;
  }
  return `${d.box.join(' × ')} mm (${d.box.map(inch).join(' × ')} in)`;
}
PRODUCTS.sort((a, b) => (a.soldOut ? 1 : 0) - (b.soldOut ? 1 : 0) || a.num - b.num); // by card number, sold-out products last
const productById = (id) => PRODUCTS.find((p) => p.id === id);
const colorById = (id) => COLORS.find((c) => c.id === id);
const designById = (id) => DESIGNS.find((d) => d.id === id);
const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}${text ? '?text=' + encodeURIComponent(text) : ''}`;

/* ---------- Cart ---------- */
// Items store ids only; labels are rendered in the current language.
const CART_KEY = 'lc_cart_v2';
const Cart = {
  get() {
    try {
      const items = (JSON.parse(localStorage.getItem(CART_KEY)) || [])
        .map((i) => (i.productId === 'fichas' && !i.design ? { ...i, design: 'sakura' } : i)) // token packs saved before they had a design
        .filter((i) => { const p = productById(i.productId); return p && !p.soldOut && (!p.designs || p.designs.includes(i.design)) && !!designById(i.design)?.available; });
      // Carts saved while quarters-only was 6 or 7 columns, and pesos (paused for now).
      for (const i of items) { const p = i.coins && coinPreset(i.coins.preset); if (p?.mix) i.coins.mix = { ...p.mix }; }
      return items.filter((i) => !i.coins || (COIN_SETS[coinPreset(i.coins.preset).cur].available !== false && !coinPreset(i.coins.preset).hidden));
    } catch { return []; }
  },
  save(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    renderCartCount();
    renderCartDrawer();
  },
  add(item) {
    const items = Cart.get();
    const same = items.find((i) => i.key === item.key);
    if (same) same.qty += item.qty; else items.push(item);
    Cart.save(items);
  },
  setQty(key, qty) {
    let items = Cart.get();
    items = qty <= 0 ? items.filter((i) => i.key !== key) : items.map((i) => (i.key === key ? { ...i, qty } : i));
    Cart.save(items);
  },
  total() { return Cart.get().reduce((s, i) => s + (unitPrice(i) ?? 0) * i.qty, 0); },
  tbdCount() { return Cart.get().filter((i) => unitPrice(i) == null).length; },
  count() { return Cart.get().reduce((s, i) => s + i.qty, 0); },
};

// Extra 100-token packs on a fichero (old carts stored `true` for one pack).
const extraPacks = (i) => (i.extra === true ? 1 : Math.max(0, Math.min(10, Math.floor(Number(i.extra) || 0))));

// Price of one unit, taking the chosen size and extra tokens into account.
function unitPrice(i) {
  const p = productById(i.productId);
  const extra = p.extraFichas ? extraPacks(i) * p.extraFichas : 0;
  if (p.sizes) return (p.sizes.find((s) => s.id === i.size) || p.sizes[0]).price + extra;
  return p.price + extra;
}
const lineTotal = (i) => { const u = unitPrice(i); return u == null ? null : u * i.qty; };

function itemSummary(i) {
  const p = productById(i.productId);
  const parts = [];
  if (p.sizes) parts.push(`${t('opt.size')}: ${L((p.sizes.find((s) => s.id === i.size) || p.sizes[0]).name)}`);
  parts.push(`${t('opt.design')}: ${L(designById(i.design).name)}`);
  parts.push(`${t('opt.color')}: ${L(colorById(i.color).name)}`);
  if (i.coins) parts.push(`${t('coins.label')}: ${coinsText(i.coins)}`);
  if (p.extraFichas && extraPacks(i)) parts.push(t('opt.extraShort', { n: extraPacks(i) * 100 }));
  return parts.join(' · ');
}

function orderText() {
  const items = Cart.get();
  if (!items.length) return '';
  const lines = items.map((i) => {
    const p = productById(i.productId);
    const u = unitPrice(i);
    return `• ${i.qty} × ${L(p.name)} (${u == null ? t('price.tbd') : money(u) + ' ' + t('msg.each')})\n   ${itemSummary(i)}${i.notes ? `\n   ${t('msg.notes')}: ${i.notes}` : ''}`;
  });
  const tbd = Cart.tbdCount();
  return `${t('msg.order')}\n${lines.join('\n')}\n${t('msg.total')}: ${money(Cart.total())}${tbd ? ' ' + t('cart.tbd', { n: tbd }) : ''}`;
}

/* ---------- Meta Pixel events (base code is in each page's <head>) ---------- */
// Only product ids, quantities and amounts: never send notes, names, emails, phones or addresses.
function trackPixel(event, items, value, extra = {}, options) {
  if (typeof fbq !== 'function') return;
  fbq('track', event, {
    content_type: 'product',
    content_ids: [...new Set(items.map((i) => i.id))],
    contents: items,
    value: Math.round(value * 100) / 100,
    currency: 'USD',
    ...extra,
  }, options);
}

/* ---------- Header / footer ---------- */
const NAV = [
  { href: 'index.html', label: 'nav.home', key: 'inicio' },
  { href: 'productos.html', label: 'nav.products', key: 'productos' },
  { href: 'contacto.html', label: 'nav.contact', key: 'contacto' },
];

const tiktokIcon = '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="currentColor" aria-hidden="true"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.4a2.9 2.9 0 1 1-2-2.7V9.2a6.3 6.3 0 1 0 5.4 6.2V8.6a8.2 8.2 0 0 0 3.8 1.2V6.7Z"/></svg>';
const waIcon = '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"/></svg>';
const bagIcon = '<svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';

function langToggle() {
  return `<div class="lang-toggle" role="group" aria-label="Idioma / Language">
    <button type="button" data-lang="es" aria-pressed="${LANG === 'es'}">ES</button>
    <button type="button" data-lang="en" aria-pressed="${LANG === 'en'}">EN</button>
  </div>`;
}

function renderHeader() {
  const page = document.body.dataset.page;
  const links = NAV.map((n) => `<a href="${n.href}" class="nav-link ${n.key === page ? 'is-active' : ''}">${t(n.label)}</a>`).join('');
  document.getElementById('site-header').innerHTML = `
  <div class="bg-plum text-cream text-center text-xs sm:text-sm py-2 px-4 tracking-wide">${t('announce')}</div>
  <header class="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-plum/10">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
      <a href="index.html" class="flex items-center gap-3 shrink-0" aria-label="Lotería Coqueta">
        <img src="assets/logo.png" alt="" class="w-14 h-14 drop-shadow-sm">
        <span class="hidden sm:block leading-none">
          <span class="block font-display font-semibold tracking-[0.18em] text-plum text-sm">LOTERÍA</span>
          <span class="block font-script text-rose text-3xl -mt-1">Coqueta</span>
        </span>
      </a>
      <nav class="hidden md:flex items-center gap-8">${links}</nav>
      <div class="flex items-center gap-1 sm:gap-2">
        ${langToggle()}
        <a href="${CONFIG.tiktok}" target="_blank" rel="noopener" class="hidden sm:inline-flex p-2 rounded-full text-plum hover:bg-blush/50" aria-label="TikTok">${tiktokIcon}</a>
        <button id="cart-btn" class="relative p-2 rounded-full text-plum hover:bg-blush/50" aria-label="${t('cart.title')}">
          ${bagIcon}
          <span id="cart-count" class="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-rose text-white text-[11px] font-bold grid place-items-center hidden"></span>
        </button>
        <button id="menu-btn" class="md:hidden p-2 text-plum" aria-label="Menu" aria-expanded="false">
          <svg viewBox="0 0 24 24" class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>
    <nav id="mobile-nav" class="md:hidden hidden border-t border-plum/10 px-6 py-4 flex-col gap-4 bg-cream">${links}</nav>
  </header>`;

  document.getElementById('menu-btn').addEventListener('click', (e) => {
    const nav = document.getElementById('mobile-nav');
    const open = nav.classList.toggle('hidden') === false;
    nav.classList.toggle('flex', open);
    e.currentTarget.setAttribute('aria-expanded', open);
  });
  document.getElementById('cart-btn').addEventListener('click', openCart);
  document.querySelectorAll('#site-header [data-lang]').forEach((b) => b.addEventListener('click', () => b.dataset.lang !== LANG && setLang(b.dataset.lang)));
}

function renderFooter() {
  document.getElementById('site-footer').innerHTML = `
  <footer class="bg-plum text-cream/90 mt-24">
    <div class="papel h-6"></div>
    <div class="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-3">
      <div class="flex items-center gap-4">
        <img src="assets/logo.png" alt="Lotería Coqueta" class="w-20 h-20">
        <p class="text-sm leading-relaxed">${t('footer.tagline')}</p>
      </div>
      <div>
        <p class="font-display text-lg text-cream mb-3">${t('footer.explore')}</p>
        <ul class="space-y-2 text-sm">${NAV.map((n) => `<li><a class="hover:text-blush" href="${n.href}">${t(n.label)}</a></li>`).join('')}</ul>
      </div>
      <div>
        <p class="font-display text-lg text-cream mb-3">${t('footer.contact')}</p>
        <ul class="space-y-2 text-sm">
          <li><a href="${waLink(t('msg.hi'))}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 hover:text-blush">${waIcon} ${CONFIG.whatsappDisplay}</a></li>
          <li><a href="${CONFIG.tiktok}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 hover:text-blush">${tiktokIcon} ${CONFIG.tiktokHandle}</a></li>
          <li><a class="hover:text-blush break-all" href="mailto:${CONFIG.email}">${CONFIG.email}</a></li>
        </ul>
      </div>
    </div>
    <nav class="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-cream/75 px-6 pb-4" aria-label="Legal">
      ${[['privacidad', 'legal.privacy'], ['terminos', 'legal.terms'], ['envios', 'legal.shipping'], ['devoluciones', 'legal.returns']].map(([id, k]) => `<a class="hover:text-blush underline-offset-2 hover:underline" href="legal.html#${id}">${t(k)}</a>`).join('')}
    </nav>
    <p class="text-center text-xs text-cream/60 pb-8">© ${new Date().getFullYear()} Lotería Coqueta</p>
  </footer>`;
}

function mountWhatsAppButton() {
  const a = document.createElement('a');
  a.id = 'wa-float';
  a.target = '_blank'; a.rel = 'noopener';
  a.className = 'fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-lg hover:scale-105 transition';
  a.setAttribute('aria-label', 'WhatsApp');
  a.innerHTML = waIcon.replace('w-5 h-5', 'w-7 h-7');
  document.body.appendChild(a);
  onLang(() => (a.href = waLink(t('msg.hi'))));
}

/* ---------- Cart drawer ---------- */
function renderCartCount() {
  const n = Cart.count();
  const el = document.getElementById('cart-count');
  if (el) { el.textContent = n; el.classList.toggle('hidden', n === 0); }
  const fab = document.getElementById('cart-fab');
  if (fab) {
    fab.classList.toggle('hidden', n === 0);
    fab.innerHTML = `${bagIcon.replace('w-6 h-6', 'w-5 h-5')}<span>${t('cart.view')}</span><span class="bg-rose text-white rounded-full min-w-6 h-6 px-1.5 grid place-items-center text-xs font-bold">${n}</span>`;
  }
}

function mountCartButton() {
  // Always-visible way back to the order once something is in it (the header icon is easy to miss on phones).
  const b = document.createElement('button');
  b.id = 'cart-fab';
  b.type = 'button';
  b.className = 'hidden fixed bottom-5 left-5 z-40 h-14 pl-4 pr-3 rounded-full bg-plum text-cream font-semibold shadow-lg flex items-center gap-2 hover:scale-105 transition';
  b.addEventListener('click', openCart);
  document.body.appendChild(b);
}

function renderCartDrawer() {
  const body = document.getElementById('cart-items');
  if (!body) return;
  const items = Cart.get();
  if (!items.length) {
    body.innerHTML = `<div class="text-center py-16 text-plum/70">
      <p class="font-display text-xl text-plum mb-2">${t('cart.emptyTitle')}</p>
      <p class="text-sm mb-6">${t('cart.emptyBody')}</p>
      <a href="productos.html" class="btn-primary">${t('cart.browse')}</a></div>`;
  } else {
    body.innerHTML = items.map((i) => {
      const p = productById(i.productId);
      return `
      <div class="flex gap-4 py-4 border-b border-plum/10">
        <div class="relative w-16 h-16 shrink-0">
          <img src="${itemPhoto(i)}" alt="" class="w-16 h-16 rounded-xl object-cover">
          <span class="absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white shadow" style="background:${colorById(i.color).hex}"></span>
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex justify-between gap-2"><p class="font-semibold text-plum">${L(p.name)}</p><p class="font-semibold text-plum text-right text-sm">${money(lineTotal(i))}</p></div>
          <p class="text-xs text-plum/70 mt-1">${itemSummary(i)}</p>
          ${i.notes ? `<p class="text-xs text-plum/70 mt-1 italic">“${escapeHtml(i.notes)}”</p>` : ''}
          <div class="flex items-center gap-2 mt-2">
            <button class="qty-btn !w-9 !h-9 text-lg" data-key="${escapeHtml(i.key)}" data-d="-1" aria-label="−">−</button>
            <span class="w-7 text-center">${i.qty}</span>
            <button class="qty-btn !w-9 !h-9 text-lg" data-key="${escapeHtml(i.key)}" data-d="1" aria-label="+">+</button>
            <button class="ml-auto text-xs underline text-plum/60 hover:text-rose p-2 -m-2" data-remove="${escapeHtml(i.key)}">${t('cart.remove')}</button>
          </div>
        </div>
      </div>`;
    }).join('');
  }
  document.getElementById('cart-footer').classList.toggle('hidden', !items.length);
  renderShipping();
  body.querySelectorAll('.qty-btn').forEach((b) => b.addEventListener('click', () => {
    const it = Cart.get().find((x) => x.key === b.dataset.key);
    Cart.setQty(b.dataset.key, it.qty + Number(b.dataset.d));
  }));
  body.querySelectorAll('[data-remove]').forEach((b) => b.addEventListener('click', () => Cart.setQty(b.dataset.remove, 0)));
}

function renderCartDrawerShell() {
  const head = document.getElementById('cart-head');
  if (!head) return;
  head.textContent = t('cart.title');
  document.getElementById('cart-total-label').textContent = t('cart.total');
  document.getElementById('cart-subtotal-label').textContent = t('cart.subtotal');
  document.getElementById('cart-shipping-label').textContent = t('cart.shipping');
  document.getElementById('cart-note').textContent = t('cart.note');
  document.getElementById('cart-prep').textContent = t('ship.prep');
  document.getElementById('cart-send').textContent = t('cart.send');
  document.getElementById('cart-wa').textContent = t('cart.orWa');
  document.getElementById('cart-methods').textContent = t('cart.methods');
  document.getElementById('cart-terms').innerHTML = t('cart.terms');
}

/* ---------- Shipping (server: src/worker.js → POST /api/shipping-rates) ---------- */
// Orders with a kit or fichero ship free; otherwise the customer quotes USPS with their address.
const needsShipping = () => {
  const items = Cart.get();
  if (!items.length) return false;
  return PROMO ? !items.some((i) => productById(i.productId).shipIncluded) : Cart.total() < FREE_SHIP_MIN;
};
const cartSignature = () => Cart.get().map((i) => `${i.productId}:${i.size || ''}:${extraPacks(i)}:${i.qty}`).sort().join(',');
const SHIP_KEY = 'lc_ship_v1';
const Ship = Object.assign({ address: {}, rates: null, service: null, sig: '' }, JSON.parse(sessionStorage.getItem(SHIP_KEY) || '{}'));
const saveShip = () => sessionStorage.setItem(SHIP_KEY, JSON.stringify(Ship));
const US_STATES = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY PR'.split(' ');
const shippingCents = () => (!needsShipping() ? 0 : (Ship.rates || []).find((r) => r.service === Ship.service)?.cents ?? null);

function renderShipping() {
  const box = document.getElementById('cart-ship');
  if (!box) return;
  // Quotes depend on what's in the cart; drop them when it changes.
  if (Ship.sig !== cartSignature()) { Ship.rates = null; Ship.service = null; Ship.sig = cartSignature(); saveShip(); }

  const items = Cart.get();
  const ship = shippingCents();
  const sub = Cart.total();
  document.getElementById('cart-subtotal').textContent = money(sub);
  document.getElementById('cart-shipping').textContent = !needsShipping() ? t('ship.freeShort') : ship == null ? t('ship.pending') : money(ship / 100);
  document.getElementById('cart-total').textContent = money(sub + (ship || 0) / 100);
  document.getElementById('cart-send').disabled = needsShipping() && ship == null;

  if (!items.length) { box.innerHTML = ''; return; }
  if (!needsShipping()) { box.innerHTML = `<p class="my-5 text-sm text-plum bg-blush/40 rounded-xl p-3">${t('ship.free')}</p>`; return; }

  const a = Ship.address;
  const field = (id, key, extra = '') => `<input id="ship-${key}" class="field !py-2 text-sm ${extra}" placeholder="${t('ship.' + key)}" aria-label="${t('ship.' + key)}" value="${escapeHtml(a[key] || '')}" autocomplete="${id}">`;
  box.innerHTML = `
    <div class="py-5 space-y-3">
      <p class="font-display text-lg text-plum">${t('ship.title')}</p>
      <p class="text-xs text-plum/70 -mt-2">${t('ship.intro')}</p>
      ${PROMO ? '' : `<p class="text-sm text-plum bg-blush/40 rounded-xl p-3">${t('ship.toFree', { n: money(FREE_SHIP_MIN - sub) })}</p>`}
      ${field('name', 'name')}
      ${field('address-line1', 'street1')}
      ${field('address-line2', 'street2')}
      <div class="grid grid-cols-[1fr_5.5rem_6.5rem] gap-2">
        ${field('address-level2', 'city')}
        <select id="ship-state" class="field !py-2 !px-2 text-sm" aria-label="${t('ship.state')}" autocomplete="address-level1">
          <option value="">${t('ship.state')}</option>
          ${US_STATES.map((st) => `<option ${a.state === st ? 'selected' : ''}>${st}</option>`).join('')}
        </select>
        ${field('postal-code', 'zip')}
      </div>
      <button type="button" id="ship-calc" class="btn-ghost !py-2 w-full justify-center text-sm">${t('ship.calc')}</button>
      <p id="ship-msg" class="hidden text-sm text-rose" role="alert"></p>
      <div id="ship-rates" class="space-y-2">${Ship.rates ? `<p class="text-sm font-semibold text-plum">${t('ship.choose')}</p>` + Ship.rates.map((r) => `
        <label class="opt flex items-center gap-3 cursor-pointer !py-2" aria-checked="${r.service === Ship.service}">
          <input type="radio" name="ship-rate" value="${r.service}" ${r.service === Ship.service ? 'checked' : ''} class="accent-rose">
          <span class="flex-1 text-sm"><b>${r.name}</b>${r.days ? `<br><span class="text-xs text-plum/60">${t('ship.days', { n: r.days })}</span>` : ''}</span>
          <span class="text-sm font-semibold">${r.cents ? money(r.cents / 100) : t('ship.freeShort')}</span>
        </label>`).join('') : ''}</div>
    </div>`;

  // Editing the address invalidates the quote.
  box.querySelectorAll('input.field, select').forEach((el) => el.addEventListener('input', () => {
    Ship.address[el.id.replace('ship-', '')] = el.value;
    if (Ship.rates) { Ship.rates = null; Ship.service = null; document.getElementById('ship-rates').innerHTML = ''; renderShippingTotals(); }
    saveShip();
  }));
  box.querySelectorAll('input[name=ship-rate]').forEach((r) => r.addEventListener('change', () => { Ship.service = r.value; saveShip(); renderShipping(); }));
  document.getElementById('ship-calc').addEventListener('click', getRates);
}

function renderShippingTotals() {
  const ship = shippingCents();
  document.getElementById('cart-shipping').textContent = ship == null ? t('ship.pending') : money(ship / 100);
  document.getElementById('cart-total').textContent = money(Cart.total() + (ship || 0) / 100);
  document.getElementById('cart-send').disabled = needsShipping() && ship == null;
}

async function getRates() {
  const btn = document.getElementById('ship-calc');
  const msg = document.getElementById('ship-msg');
  const a = Ship.address;
  msg.classList.add('hidden');
  if (!['name', 'street1', 'city', 'state', 'zip'].every((k) => (a[k] || '').trim())) { msg.textContent = t('ship.incomplete'); msg.classList.remove('hidden'); return; }
  btn.disabled = true; btn.textContent = t('ship.calcing');
  try {
    const items = Cart.get().map(({ productId, qty, design, color, size, extra }) => ({ productId, qty, design, color, size, extra }));
    const res = await fetch('/api/shipping-rates', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang: LANG, items, address: a }) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || res.status), { status: res.status });
    Ship.rates = data.rates;
    Ship.service = data.rates[0]?.service || null; // cheapest first
    saveShip();
    renderShipping();
  } catch (err) {
    msg.textContent = err.status === 400 ? t('ship.badAddress') : t('ship.unavailable');
    msg.classList.remove('hidden');
    btn.disabled = false; btn.textContent = t('ship.calc');
  }
}

/* ---------- Stripe checkout (server: src/worker.js → POST /api/checkout) ---------- */
async function startCheckout(btn, errorEl) {
  const items = Cart.get().map(({ productId, qty, design, color, coins, size, notes, extra }) => ({ productId, qty, design, color, coins, size, notes, extra }));
  if (!items.length) return;
  if (needsShipping() && !Ship.service) { errorEl.textContent = t('ship.needRate'); errorEl.classList.remove('hidden'); return; }
  btn.disabled = true;
  btn.textContent = t('cart.paying');
  errorEl.classList.add('hidden');
  try {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang: LANG, items, shipping: needsShipping() ? { address: Ship.address, service: Ship.service } : null }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.url) throw new Error(data.error || res.status);
    trackPixel('InitiateCheckout', items.map((i) => ({ id: i.productId, quantity: i.qty })), Cart.total(), { num_items: Cart.count() });
    location.href = data.url;
  } catch (err) {
    console.warn('Checkout unavailable:', err);
    errorEl.textContent = t('cart.payError');
    errorEl.classList.remove('hidden');
    btn.disabled = false;
    btn.textContent = t('cart.send');
  }
}

function mountCartDrawer() {
  const wrap = document.createElement('div');
  wrap.innerHTML = `
  <div id="cart-overlay" class="fixed inset-0 bg-plum/40 z-50 hidden"></div>
  <aside id="cart-drawer" class="fixed top-0 right-0 h-full w-full max-w-md bg-cream z-50 shadow-2xl translate-x-full transition-transform duration-300 flex flex-col">
    <div class="flex items-center justify-between px-6 h-20 border-b border-plum/10">
      <p id="cart-head" class="font-display text-2xl text-plum"></p>
      <button id="cart-close" class="p-2 text-plum" aria-label="×"><svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="flex-1 overflow-y-auto px-6">
      <div id="cart-items"></div>
      <div id="cart-ship"></div>
    </div>
    <div id="cart-footer" class="border-t border-plum/10 p-6 space-y-3">
      <div class="space-y-1 text-sm text-plum/80">
        <div class="flex justify-between"><span id="cart-subtotal-label"></span><span id="cart-subtotal"></span></div>
        <div class="flex justify-between"><span id="cart-shipping-label"></span><span id="cart-shipping"></span></div>
      </div>
      <div class="flex justify-between text-plum"><span id="cart-total-label"></span><span id="cart-total" class="font-semibold"></span></div>
      <p id="cart-tbd" class="hidden"></p>
      <p id="cart-prep" class="text-xs font-semibold text-plum"></p>
      <p id="cart-note" class="text-xs text-plum/70"></p>
      <button type="button" id="cart-send" class="btn-primary w-full justify-center"></button>
      <p id="cart-methods" class="text-[11px] text-center text-plum/60 tracking-wide"></p>
      <p id="cart-terms" class="text-[11px] text-center text-plum/60"></p>
      <p id="cart-error" class="hidden text-sm text-rose bg-blush/40 rounded-xl p-3" role="alert"></p>
      <a id="cart-wa" href="contacto.html#pedido" class="block text-center text-sm font-semibold text-plum underline underline-offset-4 hover:text-rose"></a>
    </div>
  </aside>`;
  document.body.appendChild(wrap);
  document.getElementById('cart-overlay').addEventListener('click', closeCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  document.getElementById('cart-send').addEventListener('click', (e) => startCheckout(e.currentTarget, document.getElementById('cart-error')));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closeCart());
  renderCartDrawerShell();
}

function openCart() {
  renderCartDrawer();
  document.getElementById('cart-overlay').classList.remove('hidden');
  document.getElementById('cart-drawer').classList.remove('translate-x-full');
}
function closeCart() {
  document.getElementById('cart-overlay')?.classList.add('hidden');
  document.getElementById('cart-drawer')?.classList.add('translate-x-full');
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- Shared product card (styled like a lotería card) ---------- */
function productCard(p) {
  return `
  <a href="producto.html?id=${p.id}" class="loteria-card group">
    <div class="flex justify-between items-center px-1 pb-2 font-display text-plum">
      <span class="text-lg font-semibold">${p.num}</span>
      <span class="text-sm font-semibold">${priceLabel(p)}</span>
    </div>
    <div class="relative aspect-[4/3] overflow-hidden rounded-md bg-blush/30">
      <img src="${p.image}" alt="${escapeHtml(L(p.name))}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500 ${p.soldOut ? 'grayscale opacity-60' : ''}" loading="lazy">
      ${p.soldOut ? `<span class="absolute top-2 left-2 bg-plum text-cream text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full">${t('stock.out')}</span>` : ''}
    </div>
    <p class="loteria-title">${L(p.card)}</p>
    <p class="text-sm text-plum/75 text-center px-2 pb-1">${L(p.short)}</p>
  </a>`;
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  mountCartDrawer();
  mountCartButton();
  mountWhatsAppButton();
  renderCartCount();
  applyI18n();
});
