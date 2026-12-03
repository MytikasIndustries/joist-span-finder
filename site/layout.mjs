// Shared layout and small components for the Mytikas Steel site.
// Every page module returns plain HTML strings built with these helpers.
import { readFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync(new URL('./assets/img/manifest.json', import.meta.url), 'utf8'));

export const SITE = {
  name: 'Mytikas Steel',
  origin: 'https://mytikassteel.com',
  phone: '(719) 258-9891',
  tel: '+17192589891',
  email: 'info@mytikasindustries.com',
  address: ['1173 SH 120', 'Florence, CO 81226'],
  rev: 'REV 0.1 · DEC 2026',
  copyright: '© 2026 Florence Factory Holdings, LLC, doing business as Mytikas Industries. All rights reserved.',
};

export const NAV = [
  ['tools', '/tools/', 'Tools'],
  ['products', '/products/', 'Products'],
  ['line', '/the-line/', 'The Line'],
  ['library', '/library/', 'Library'],
  ['builders', '/builders/', 'Builders'],
  ['developers', '/developers/', 'Developers'],
];

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// A visible placeholder: text the team still has to supply or confirm.
export const ph = (text) => `<em class="ph">[${text}]</em>`;

// A best guess, shown as fact; staging underlines it so the team can confirm it.
export const guess = (text) => `<span class="guess">${text}</span>`;

// A planned section, shown as a stub on staging.
export const stub = (title, text) =>
  `<div class="stub"><span class="label">Stub · ${title}</span><p>${text}</p></div>`;

// Responsive image from the optimized set in /assets/img (1600 and 800 wide).
export function img(name, alt, { eager = false, sizes = '100vw', cls = '' } = {}) {
  const size = manifest[name];
  if (!size) throw new Error(`No image named ${name}`);
  const small = manifest[`${name}-800`];
  const srcset = small ? ` srcset="/assets/img/${name}-800.webp 800w, /assets/img/${name}.webp ${size[0]}w" sizes="${sizes}"` : '';
  return `<img src="/assets/img/${name}.webp"${srcset} width="${size[0]}" height="${size[1]}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''}>`;
}

export const label = (text, extra = '') => `<span class="label${extra ? ` ${extra}` : ''}">${text}</span>`;

export function sheetHead({ sheet, title, lede = '', tag = 'h2' }) {
  return `<div class="sheet-head">${sheet ? label(sheet) : ''}<${tag}>${title}</${tag}>${lede ? `<p>${lede}</p>` : ''}</div>`;
}

export function crumbs(items) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Mytikas Steel</a>${items
    .map(([href, text]) => `<span aria-hidden="true">/</span>${href ? `<a href="${href}">${text}</a>` : `<span>${text}</span>`}`)
    .join('')}</nav>`;
}

export function pageHead({ crumbs: c = [], sheet, title, lede, figure = '', aside = '' }) {
  return `<header class="page-head gridbg"><div class="wrap">
<div class="text">${c.length > 1 ? crumbs(c) : ''}${sheet ? label(sheet) : ''}<h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}</div>
${figure ? `<figure>${figure}</figure>` : ''}${aside ? `<div class="aside">${aside}</div>` : ''}
</div></header>`;
}

export function card({ href, media = '', title, text, code, status = '', live = false, planned = false, rendering = false }) {
  const tag = href ? 'a' : 'div';
  return `<${tag}${href ? ` href="${href}"` : ''} class="card${planned ? ' planned' : ''}">${
    media ? `<span class="media">${media}${rendering ? '<span class="rendering-tag">RENDERING</span>' : ''}</span>` : ''
  }<span class="inner"><h3>${title}</h3><p>${text}</p></span>${
    code || status ? `<span class="foot"><span>${code ?? ''}</span>${status ? `<span class="status${live ? ' live' : ''}">${status}</span>` : ''}</span>` : ''
  }</${tag}>`;
}

export function ctaBand({ title = 'Send us the plans.', text = 'Standard profiles by the piece, or a whole frame built to your drawings. We come back with profile, gauge, price and schedule.', primary = ['/quote/', 'Request a quote'], secondary = ['/tools/joist-span-finder/', 'Size a frame now'], mark = false } = {}) {
  return `<section class="cta-band${mark ? ' black' : ''}" aria-label="Next step"><div class="wrap">
${mark ? '<img class="hero-mark" src="/assets/brand/mark-steel-on-black.png" alt="Mytikas Industries" width="284" height="300" loading="lazy">' : ''}<div><span class="dash"></span><h2 style="margin-top:24px">${title}</h2><p>${text}</p></div>
<div class="actions"><a class="btn orange" href="${primary[0]}">${primary[1]}</a><a class="btn on-dark" href="${secondary[0]}">${secondary[1]}</a><a class="btn on-dark" href="tel:${SITE.tel}">Call ${SITE.phone}</a></div>
</div></section>`;
}

export function header(current, wrap = 'wrap') {
  return `<a class="skip" href="#main">Skip to content</a>
<div class="staging" id="staging" hidden><div class="${wrap}"><span><b>STAGING</b> · PRIVATE PREVIEW · NOT THE LIVE SITE</span><span>Text in <span class="ph">[brackets]</span> is a placeholder · <span class="guess">dotted underline</span> is a best guess to confirm</span></div></div>
<header class="site-header"><div class="${wrap}">
<a class="lockup" href="/" aria-label="Mytikas Steel, a Mytikas Industries company, home"><img class="mark" src="/assets/brand/mark-black.svg" alt="" width="30" height="32"><span class="lockup-rule" aria-hidden="true"></span><span class="wordmark"><span class="name">MYTIKAS <span>STEEL</span></span><span class="endorse">A MYTIKAS INDUSTRIES COMPANY</span></span></a>
<button class="menu-toggle" type="button" aria-expanded="false">MENU</button>
<nav class="nav" aria-label="Main">${NAV.map(([id, href, text]) => `<a href="${href}"${id === current ? ' aria-current="page"' : ''}>${text}</a>`).join('')}</nav>
<a class="btn orange small cta" href="/quote/">Request a quote</a>
</div></header>`;
}

export function footer(sheet = '', wrap = 'wrap') {
  return `<footer class="title-block"><div class="${wrap}">
<div class="grid">
<div class="stamp"><img src="/assets/brand/mark-black.svg" alt="Mytikas Industries" width="38" height="40"><span><b>MYTIKAS STEEL</b><br>A Mytikas Industries company<br><a href="https://www.mytikasindustries.com">mytikasindustries.com</a></span></div>
<div>${SITE.address.join('<br>')}<br>Visits by appointment</div>
<div><a href="tel:${SITE.tel}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a><br>mytikassteel.com</div>
<div class="links"><a href="/tools/">Tools</a><a href="/products/">Products</a><a href="/the-line/">The Line</a><a href="/library/">Library</a><a href="/film/">Film</a></div>
<div class="links"><a href="/builders/">Builders and GCs</a><a href="/developers/">Developers</a><a href="/about/">About</a><a href="/quote/">Request a quote</a><a href="/privacy/">Privacy</a></div>
<div><b>${sheet ? `SHEET ${sheet}` : 'SHEET'}</b><br>${SITE.rev}<br>SCALE: NONE</div>
</div>
<div class="base"><span>NOT FOR CONSTRUCTION. Tool results are rough estimates; a licensed engineer must approve all framing.</span><span>${SITE.copyright}</span></div>
</div></footer>`;
}

const FAVICON_SVG = readFileSync(new URL('./assets/brand/mark-black.svg', import.meta.url), 'utf8')
  .replace('<g id="mark">', '<style>@media (prefers-color-scheme: dark){path{fill:#ffffff}}</style><g id="mark">');
const FAVICON = 'data:image/svg+xml,' + encodeURIComponent(FAVICON_SVG);

export const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Hanken+Grotesk:wght@400;500;600&display=swap">`;

export function head({ title, description, path, image = 'hero-punched-joists' }) {
  const full = path === '/' ? 'Mytikas Steel · Light-gauge steel framing, cut to the mil' : `${title} · Mytikas Steel`;
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE.origin}${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Mytikas Steel">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE.origin}${path}">
<meta property="og:image" content="${SITE.origin}/assets/img/${image}.webp">
<meta name="theme-color" content="#f3f4f5">
<link rel="icon" href="${FAVICON}">
${FONTS}
<link rel="stylesheet" href="/assets/site.css">`;
}

export function render(page) {
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
${head(page)}
</head>
<body>
${header(page.nav)}
<main id="main">
${page.body}
</main>
${footer(page.sheet)}
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}
