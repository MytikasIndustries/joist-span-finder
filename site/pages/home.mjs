import { img, label, sheetHead, card, ctaBand, ph } from '../layout.mjs';
import { heroMarks, rollerMarks, joistIcon, deckPlan } from './drawings.mjs';

export const LIBRARY_INDEX = [
  ['3.1', '/library/reading-an-ssma-code/', 'Reading an SSMA code', 'GUIDE'],
  ['3.2', '/library/gauge-and-mils/', 'Gauge, mils and what each carries', 'GUIDE'],
  ['3.3', '/library/l360-or-l480/', 'L/360 or L/480: how firm should the floor feel?', 'GUIDE'],
  ['3.4', '/library/snow-loads-and-decks/', 'Snow loads and decks in Colorado', 'GUIDE'],
  ['3.5', '/library/blocking-and-bridging/', 'Solid blocking and cross bridging', 'GUIDE'],
  ['3.6', '/library/point-loads/', 'Point loads: the hot tub question', 'GUIDE'],
  ['3.7', '/library/reading-a-takeoff/', 'Reading a Mytikas takeoff', 'GUIDE'],
  ['3.8', '/library/icc-es-esr-4576/', 'ICC-ES Certified: what ESR-4576 covers', 'SPEC'],
  ['3.9', '/library/steel-outdoors/', 'Steel outdoors: coatings and exposure', 'GUIDE'],
  ['3.10', '/library/wood-to-steel/', 'Switching from wood to steel', 'GUIDE'],
  ['3.11', '', 'Fastening and screw patterns', 'PLANNED'],
  ['3.12', '', 'Openings and headers', 'PLANNED'],
  ['3.13', '', 'Sound and fire-rated assemblies', 'PLANNED'],
  ['3.14', '', 'Working with your building inspector', 'PLANNED'],
];

export const TOOL_CARDS = (all = false) => {
  const list = [
    { href: '/tools/joist-span-finder/', title: 'Joist span finder', text: 'Decks, floors and ceilings: the joist, a takeoff and a rough material budget.', code: 'T-01', status: 'ISSUED · LIVE', live: true },
    { title: 'Wall stud height', text: 'Stud size and spacing for a wall height and wind load.', code: 'T-02', status: 'IN DEVELOPMENT', planned: true },
    { title: 'Truss estimator', text: 'Span, pitch and spacing to a truss count and weight.', code: 'T-03', status: 'IN DEVELOPMENT', planned: true },
    { title: 'Panel planner', text: 'Lay out flat-pack wall panels from a floor plan.', code: 'T-04', status: 'IN DEVELOPMENT', planned: true },
  ];
  if (all) {
    list.push(
      { title: 'Header and beam finder', text: 'Built-up steel headers for an opening width and the load above it.', code: 'T-05', status: 'PROPOSED', planned: true },
      { title: 'Wood to steel', text: 'Enter the lumber on your plans; get the steel member that does the same job.', code: 'T-06', status: 'PROPOSED', planned: true },
      { title: 'Weight and bundle', text: 'Pieces and lengths to total weight, bundle count and a truck plan.', code: 'T-07', status: 'PROPOSED', planned: true },
    );
  }
  return list.map((t) => card({ ...t, text: t.planned ? `${t.text}` : t.text })).join('\n');
};

export const PRODUCT_CARDS = () =>
  [
    { href: '/products/framing-members/', media: img('punched-joists', 'Punched steel joists with service holes', { sizes: '(max-width: 900px) 100vw, 400px' }), title: 'Framing members', text: 'Studs, track, joists and headers, cut, punched and labeled to your list.', code: '2.1', status: 'BY THE PIECE' },
    { href: '/products/wall-panels/', media: img('panels-line', 'Panelized steel wall sections on the factory floor', { sizes: '(max-width: 900px) 100vw, 400px' }), rendering: true, title: 'Wall panels', text: 'Assembled square in our factory and delivered ready to erect, framed to finished.', code: '2.2', status: 'PANELIZED' },
    { href: '/products/floor-systems/', media: img('floor-panel', 'An assembled steel floor panel with punched joists', { sizes: '(max-width: 900px) 100vw, 400px' }), title: 'Floor systems', text: 'Joists by the piece, or floor panels with service openings already formed.', code: '2.3', status: 'PIECE · PANEL' },
    { href: '/products/roof-trusses/', media: img('trusses-stacked', 'Steel roof trusses stacked on the factory floor', { sizes: '(max-width: 900px) 100vw, 400px' }), title: 'Roof trusses', text: 'Roll-formed and assembled to your spans and loads, delivered stacked and labeled.', code: '2.4', status: 'ASSEMBLED' },
    { href: '/products/deck-framing/', media: deckPlan(), title: 'Deck framing', text: 'Joists, rim track, ledger and blocking for a steel deck, sized in the span finder.', code: '2.5', status: 'BY THE PIECE' },
    { href: '/products/custom-components/', media: img('steel-coils', 'Coils of galvanized steel waiting for the roll-former', { sizes: '(max-width: 900px) 100vw, 400px' }), title: 'Custom components', text: 'Something outside these lines, made to order from the same coil.', code: '2.6', status: 'TO ORDER' },
  ]
    .map(card)
    .join('\n');

export const libraryTable = (rows = LIBRARY_INDEX) => `<div class="table-scroll"><table class="spec">
<thead><tr><th style="width:72px">NO.</th><th>TITLE</th><th style="width:90px">TYPE</th></tr></thead>
<tbody>${rows.map(([n, href, title, type]) => `<tr><td class="mono">${n}</td><td>${href ? `<a href="${href}">${title}</a>` : `<span class="muted">${title}</span>`}</td><td class="type">${type}</td></tr>`).join('')}</tbody>
</table></div>`;

const body = `
<section class="hero" aria-label="Cut to the mil">
${img('hero-punched-joists', 'Close-up of galvanized steel joists with punched web openings', { eager: true })}
<div class="fade" aria-hidden="true"></div>
${heroMarks()}
<div class="wrap">
${label('MYTIKAS STEEL · FLORENCE, COLORADO', 'on-dark')}
<h1>Cut to<br>the mil.</h1>
<a class="arrow-link" href="/tools/joist-span-finder/">Size a frame now</a>
</div>
</section>

<section class="statement">
<span class="dash"></span>
<h2>The frame is the instrument.</h2>
<p>Light-gauge steel framing members, wall panels, floor systems and roof trusses, roll-formed in our Florence factory from galvanized American steel. Punched, labeled and cut to the length your job needs.</p>
</section>

<section class="telemetry" aria-label="Key figures"><div class="wrap">
<div class="cell"><span class="bar"></span>${label('ACCURACY')}<p class="fig">0.5<small>mm</small></p><p class="note">Every member, formed to within half a millimeter</p></div>
<div class="cell"><span class="bar"></span>${label('GAUGE')}<p class="fig">20 to 12</p><p class="note">Galvanized American steel</p></div>
<div class="cell"><span class="bar"></span>${label('MEMBER WIDTHS')}<p class="fig">3.5 to 14<small>in</small></p><p class="note">Finished member widths</p></div>
<div class="cell"><span class="bar"></span>${label('SHIPS IN')}<p class="fig">2 to 4<small>wk</small></p><p class="note">Typical for small jobs; many larger projects in under 30 days</p></div>
</div></section>

<section class="section gridbg" id="sizing"><div class="wrap split">
<div class="text">
${label('SHEET 01 · LIVE SIZING')}
<h2>A 20 × 14 ft deck, sized.</h2>
<p>Three answers in: a joist, a takeoff and a rough material budget out. When it looks right, send it to the people who make it.</p>
<a class="btn" href="/tools/joist-span-finder/" style="align-self:flex-start">Open the Joist Span Finder</a>
</div>
<div class="panel"><div class="readout">
<div class="top"><span>T-01 · JOIST SPAN FINDER</span><span class="live">● LIVE · EXAMPLE</span></div>
<div class="body">${joistIcon()}<div style="display:flex;flex-direction:column;gap:8px"><span class="member">600S200-54</span><span class="what">16 joists at 16" o.c. · one 14'-0" span · attached</span></div></div>
<div class="cols"><div>LOAD<span>10 + 40 psf</span></div><div>FEEL<span>L/360</span></div><div>BUDGET<span>$1,100 to 1,200</span></div></div>
</div><p class="fine mt-24">Example only. Steel only, at today's price; your figures come from the tool. Not for construction.</p></div>
</div></section>

<section class="section"><div class="wrap">
${sheetHead({ sheet: 'SHEET 02 · PRODUCTS', title: 'Five lines. One factory.', lede: 'Buy one, or combine them into a complete framing package. Order standard profiles by the piece, or send us your plans and we build to them.' })}
<div class="cards">${PRODUCT_CARDS()}</div>
</div></section>

<section class="loop" aria-label="From coil to component">
<video autoplay muted loop playsinline preload="metadata" poster="/assets/img/poster-coil-to-component.webp" aria-label="Steel moving through the roll-former, punched, cut and assembled into panels and trusses"><source src="/assets/video/loop-coil-to-component.mp4" type="video/mp4"></video>
${img('poster-coil-to-component', 'Steel coils on the factory floor', { cls: 'still' })}
<div class="cap">${label('SHEET 02A · FROM COIL TO COMPONENT', 'on-dark')}<strong>Coil in. Labeled framing out.</strong></div>
</section>

<section class="section"><div class="wrap">
${sheetHead({ sheet: 'SHEET 03 · TOOLS', title: 'The drawing set.', lede: 'Free tools for the people who frame. Size it, price it roughly, then send it to us.' })}
<div class="cards four">${TOOL_CARDS()}</div>
<p class="mt-24"><a class="arrow-link" href="/tools/">All tools</a></p>
</div></section>

<section class="section white rule-top"><div class="wrap">
${sheetHead({ sheet: 'SHEET 04 · WHO WE BUILD FOR', title: 'Built for the people who build.' })}
<div class="roles">
<a href="/builders/">${label('BUILDERS AND MAKERS')}<h3>The size, the part and the price, fast.</h3><p>Size it in the span finder, then order by the piece or as a package. Part names you already use, a part number printed on every member.</p><span class="arrow-link">For builders</span></a>
<a href="/builders/#superintendents">${label('GCS AND SUPERINTENDENTS')}<h3>A schedule you can hold.</h3><p>Labeled members in the order you need them, service holes already punched, panels ready to erect. Less cutting on site, fewer trips to the yard.</p><span class="arrow-link">For GCs</span></a>
<a href="/developers/">${label('DEVELOPERS AND EXECUTIVES')}<h3>Repeatable, on a factory schedule.</h3><p>Wall, floor and roof panels made the same way every time, from one 120,000 sq ft factory under one roof, with the paper trail to match.</p><span class="arrow-link">For developers</span></a>
</div>
</div></section>

<section class="section"><div class="wrap split" style="align-items:flex-start">
<div class="text" style="flex:1 1 320px">
${label('SHEET 05 · LIBRARY')}
<h2>Specifications, in plain words.</h2>
<p>How every part is named, how to read it, and how it holds up. Written for the newcomer, checked by the people who make it.</p>
<a class="arrow-link" href="/library/">The Library</a>
</div>
<div class="panel" style="flex:2 1 600px">${libraryTable(LIBRARY_INDEX.slice(0, 5))}</div>
</div></section>

<section class="bleed" id="the-line">
<figure>${img('howick-rollers', 'Forming rolls and drive gears inside our Howick FRAMA roll-former', { sizes: '(max-width: 900px) 100vw, 55vw' })}${rollerMarks()}</figure>
<div class="text">
${label('SHEET 06 · THE LINE')}
<h2>Formed to within half a millimeter.</h2>
<p>When we invested in our light-gauge steel line, we chose Howick FRAMA: precise, capable and fast. It forms, punches, marks and cuts every piece in one pass, so your job arrives on time and to the mil.</p>
<dl class="dl">
<div><dt>FRAMA 7800 · JOISTS</dt><dd>2,460 ft/hr</dd></div>
<div><dt>FRAMA 7600 · STUDS, TRUSSES</dt><dd>2,624 ft/hr</dd></div>
<div><dt>ACCURACY</dt><dd>0.5 mm</dd></div>
<div class="hot"><dt>IN ONE PASS</dt><dd>Form · punch · cut</dd></div>
</dl>
<p class="fine">Line speeds are Howick's published maximums; real output varies with the part.</p>
<a class="arrow-link" href="/the-line/">Inside the line</a>
</div>
</section>

${ctaBand({ mark: true })}
`;

export default [
  {
    path: '/',
    nav: 'home',
    sheet: '00 · HOME',
    title: 'Home',
    description: 'Light-gauge steel framing members, wall panels, floor systems and roof trusses, roll-formed in Florence, Colorado. Size a frame, then send it to the people who make it.',
    body,
  },
];
