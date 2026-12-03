import { img, label, sheetHead, pageHead, ctaBand, ph, guess, stub, card } from '../layout.mjs';
import { PRODUCT_CARDS } from './home.mjs';
import { cSection, deckPlan } from './drawings.mjs';
import { PROFILES } from '../../src/logic.js';

const crumbsP = (title) => [['/products/', 'Products'], ['', title]];

const ORDER_STEPS = `<ol class="steps">
<li><h3>Send plans</h3><p>Drawings, or a list of profiles, gauges, lengths and quantities.</p></li>
<li><h3>Scope</h3><p>We agree the members, panels and finish level with you.</p></li>
<li><h3>Quote</h3><p>Profile, gauge, price and schedule, confirmed against your plans.</p></li>
<li><h3>Machine file</h3><p>The production file sets member lengths, fastener locations, service openings and labels.</p></li>
<li><h3>Fabrication</h3><p>Cut, swaged, punched, dimpled and labeled in Florence, then assembled to the agreed panel scope.</p></li>
<li><h3>Delivery</h3><p>Rail or truck, crated and labeled in the order you build.</p></li>
</ol>`;

const ICC = `<div class="cols2">
<div class="side">${label('CERTIFICATION')}<h2>ICC-ES Certified.</h2></div>
<div class="main">
<p>Our cold-formed steel studs, tracks and joists are listed in ICC-ES Evaluation Report ESR-4576, evaluated under the 2021, 2018, 2015 and 2012 International Building Code and International Residential Code, and made in Florence under a quality program inspected by ICC-ES.</p>
<p><a href="/library/icc-es-esr-4576/">What ESR-4576 covers</a> · <a href="https://icc-es.org/wp-content/uploads/report-directory/ESR-4576.pdf" rel="noopener">The report at icc-es.org</a></p>
</div></div>`;

const overview = `
${pageHead({
  crumbs: [['', 'Products']],
  sheet: 'SHEET 02 · PRODUCTS',
  title: 'Steel framing, panels and trusses.',
  lede: 'Roll-formed in Florence, Colorado, from galvanized American steel. Order standard profiles by the piece, or send us your plans and we design, engineer and build to them.',
  figure: img('factory-floor-trusses', 'Light-gauge steel roof trusses and framing stock on the Mytikas factory floor', { eager: true, sizes: '(max-width: 900px) 100vw, 45vw' }),
})}
<section class="section"><div class="wrap">
${sheetHead({ sheet: '2.0 · THE LINES', title: 'Five lines. One factory.', lede: 'Buy one, or combine them into a complete framing package.' })}
<div class="cards">${PRODUCT_CARDS()}</div>
</div></section>

<section class="section white rule-top"><div class="wrap">
<div class="cols2">
<div class="side">${label('TWO WAYS TO BUY')}<h2>By the piece, or to your plans.</h2></div>
<div class="main">
<ul class="ticks">
<li><b>Standard profiles.</b> Know what you need? Order studs, track and joists by profile, gauge and length. No drawings required.</li>
<li><b>Made to your plans.</b> Send a floor plan, architectural drawings or a full engineered set. We turn it into labeled members, panels and trusses.</li>
</ul>
</div></div>
<div class="cols2">
<div class="side">${label('ENGINEERING')}<h2>Design and engineering, if you want it.</h2></div>
<div class="main"><p>Bring as much or as little as you have. Our team handles steel detailing, structural engineering and code compliance, then turns the approved design into machine files. If you already have an engineer of record, we build to their drawings.</p></div>
</div>
${ICC}
</div></section>

<section class="section"><div class="wrap">
${sheetHead({ sheet: '2.7 · HOW AN ORDER RUNS', title: 'From plans to delivery.', lede: 'Your project sets the geometry, loads and deliverables. Our Florence production process turns that scope into labeled members and assembled sections.' })}
${ORDER_STEPS}
<dl class="dl three mt-48">
<div><dt>SMALL JOBS</dt><dd>2 to 4 weeks</dd></div>
<div><dt>MANY LARGER PROJECTS</dt><dd>Under 30 days</dd></div>
<div><dt>SHIPPING</dt><dd>Rail or truck</dd></div>
</dl>
<p class="fine mt-24">Typical ship times from an approved order. Delivery, unloading and site access are agreed in the quote.</p>
</div></section>
${ctaBand()}
`;

const profileTable = `<div class="table-scroll"><table class="spec">
<thead><tr><th>MEMBER</th><th class="num">WEB</th><th class="num">FLANGE</th><th class="num">THICKNESS</th><th class="num">WEIGHT</th></tr></thead>
<tbody>${PROFILES.map(
  (p) => `<tr><td class="mono">${p.member}</td><td class="num">${p.web}"</td><td class="num">2"</td><td class="num">${p.mil} mil (${p.gauge} ga)</td><td class="num">${p.weight.toFixed(2)} lb/ft</td></tr>`,
).join('')}</tbody></table></div>
<p class="table-note">Joist profiles in the span finder: 2" flange (S200), 5/8" lip, 50 ksi. Weights from the ClarkDietrich Technical Design Guide (CD-STR-TechGuide, eff. 06/01/24), pp. 13 to 17.</p>`;

const framing = `
${pageHead({
  crumbs: crumbsP('Framing members'),
  sheet: '2.1 · FRAMING MEMBERS',
  title: 'Framing members.',
  lede: 'Studs, track, joists and headers in light-gauge steel. Buy standard profiles by size and length, or have every member cut, punched and labeled to your cut list.',
  figure: img('punched-joists', 'Punched steel joists with service holes', { eager: true, sizes: '(max-width: 900px) 100vw, 45vw' }),
})}
<section class="telemetry" aria-label="Framing member figures"><div class="wrap">
<div class="cell"><span class="bar"></span>${label('GAUGE')}<p class="fig">20 to 12</p><p class="note">Galvanized American steel</p></div>
<div class="cell"><span class="bar"></span>${label('FINISHED WIDTHS')}<p class="fig">3.5 to 14<small>in</small></p><p class="note">Studs, track and joists</p></div>
<div class="cell"><span class="bar"></span>${label('STOCK PROFILES')}<p class="fig">4 · 6 · 8<small>in</small></p><p class="note">× 1-5/8 in flange</p></div>
<div class="cell"><span class="bar"></span>${label('LONGEST JOIST')}<p class="fig">60<small>ft</small></p><p class="note">Cut to length at the machine</p></div>
</div></section>

<section class="section"><div class="wrap">
<div class="cols2">
<div class="side">${label('AT THE MACHINE')}<h2>The decisions are made before it reaches the floor.</h2></div>
<div class="main">
<ul class="ticks">
<li><b>Cut to length.</b> Every member, to the length on your list.</li>
<li><b>Formed, not drilled.</b> Service holes, fastener dimples, swages, notches and lip cuts are formed at the machine.</li>
<li><b>Labeled.</b> A part number printed on every member, so the frame goes together the way it was drawn.</li>
<li><b>Accurate.</b> Each member formed to within half a millimeter.</li>
</ul>
<p>Nobody measures it and nobody cuts it on site. That is where the time comes back.</p>
</div></div>
</div></section>

<section class="section white rule-top"><div class="wrap split">
<div class="text">
${label('2.1A · PART MARKING')}
<h2>Every member says what it is.</h2>
<p>The marking on a Mytikas member names the maker, the profile, the thickness, the steel grade and the coating, printed at the machine as the member is formed.</p>
<p class="fine">Shown: "Mytikas 400S162 43mil 50ksi G90". On the quote, the label and the invoice, the part number is MS- plus the same name: MS-400S162-43.</p>
</div>
<div class="panel"><figure class="figure">${img('howick-operator', 'An operator at the Howick roll-former; the steel member in front is printed with its profile, thickness, grade and coating', { sizes: '(max-width: 900px) 100vw, 55vw' })}<figcaption>FRAMA LINE · FLORENCE · PART MARKING AT THE MACHINE</figcaption></figure></div>
</div></section>

<section class="section"><div class="wrap split" style="align-items:flex-start">
<div class="text">
${label('2.1B · READING THE NAME')}
<h2>600S200-54, decoded.</h2>
<p>Web depth in hundredths of an inch, the shape, the flange width in hundredths, then the steel thickness in mils. We use the same SSMA names the rest of the industry uses.</p>
<a class="arrow-link" href="/library/reading-an-ssma-code/">Reading an SSMA code</a>
<div style="margin-top:8px">${cSection()}</div>
</div>
<div class="panel">${label('JOIST PROFILES · S200')}<div style="height:14px"></div>${profileTable}</div>
</div></section>

<section class="section white rule-top"><div class="wrap">
<div class="cols2">
<div class="side">${label('2.1C · STUDS AND TRACK · S162')}<h2>Walls, from 3.5 to 8 in.</h2><p>Roll-formed on our FRAMA 7600 with a 1-5/8 in flange, in 20, 18 and 16 gauge (33, 43 and 54 mil), from 33, 50 or 80 ksi steel with at least a G60 or AZ50 coating. Every profile here is listed under ICC-ES ESR-4576.</p></div>
<div class="main"><div class="table-scroll"><table class="spec">
<thead><tr><th>WEB</th><th>STUDS</th><th>TRACK</th><th>DEFLECTION TRACK</th></tr></thead>
<tbody>
<tr><td class="mono">3.5"</td><td class="mono">350S162-33, -43, -54</td><td class="mono">362T212, 362T216</td><td class="mono">362DT212, 362DT216</td></tr>
<tr><td class="mono">4"</td><td class="mono">400S162-33, -43, -54</td><td class="mono">400T200, 400T212</td><td class="mono">400DT200, 400DT212, 400DT250</td></tr>
<tr><td class="mono">6"</td><td class="mono">600S162-33, -43, -54</td><td class="mono">600T212, 600T216, 600T238</td><td class="mono">600DT212, 600DT216</td></tr>
<tr><td class="mono">8"</td><td class="mono">800S162-33, -43, -54</td><td class="mono">800T212</td><td class="mono">800DT212</td></tr>
</tbody></table></div>
<p class="table-note">Source: our ESR-4576 profile list for the FRAMA 7600 (May 29, 2026). The FRAMA 7800 also runs 2 in flange studs from 400S200 to 1400S200 in 54, 68 and 97 mil. ${guess('Track comes in the same 33, 43 and 54 mil as the studs. Every piece is cut to length: studs to your wall height, track in 10 ft lengths unless you ask for longer.')}</p>
<p><b>Headers</b> are built up from these members, box or back-to-back, to your engineer's design. ${guess('Our standard headers pair 6 to 12 in members, 43 to 97 mil, for openings up to 12 ft; your engineer picks the size for each opening.')}</p>
</div></div>
</div></section>
${ctaBand({ title: 'Send us the cut list.', text: 'Profiles, gauges, lengths and quantities. Or the drawings, and we will make the list.' })}
`;

const LEVELS = [
  ['Framed', 'Precision LGS wall, floor or roof section assembled, squared and labeled.', 1],
  ['Sheathed', 'Exterior sheathing and weather barrier applied.', 2],
  ['Insulated and openings', 'Specified thermal break and cavity insulation, with windows and doors installed.', 3],
  ['Finished', 'Agreed MEP rough-in, interior substrate and exterior finish.', 4],
];

const walls = `
${pageHead({
  crumbs: crumbsP('Wall panels'),
  sheet: '2.2 · WALL PANELS',
  title: 'Wall panels.',
  lede: 'Exterior and interior walls, assembled square in our factory and delivered ready to erect. Choose how finished they arrive.',
  figure: `${img('panels-line', 'Panelized steel wall sections on the factory floor', { eager: true, sizes: '(max-width: 900px) 100vw, 45vw' })}`,
})}
<section class="section"><div class="wrap">
${sheetHead({ sheet: '2.2A · FINISH LEVELS', title: 'Four ways to arrive.', lede: 'At the finished level, exterior and interior wall sections arrive ready to connect to one another on site.' })}
<div class="levels">${LEVELS.map(
  ([t, d, n], i) => `<div><span class="lv">LEVEL ${i + 1}</span><span class="meter">${[1, 2, 3, 4].map((k) => `<i class="${k <= n ? 'on' : ''}"></i>`).join('')}</span><h3>${t}</h3><p>${d}</p></div>`,
).join('')}</div>
</div></section>

<section class="section white rule-top"><div class="wrap">
<div class="cols2">
<div class="side">${label('WHY PANELS')}<h2>Straight, labeled, in order.</h2></div>
<div class="main"><ul class="ticks">
<li><b>Straight and true.</b> Steel does not warp, shrink or twist.</li>
<li><b>Ready to erect.</b> Panels arrive labeled, squared and in order.</li>
<li><b>Less waste.</b> Every member is cut to length at the machine.</li>
<li><b>One source.</b> Framing, panels and trusses from one factory.</li>
</ul></div></div>
</div></section>

<section class="section"><div class="wrap split">
<div class="text">${label('2.2B · SHIPPING')}<h2>Crated, ready to ship.</h2><p>Panels leave Florence crated and labeled in the order you build, by rail or truck. Unloading and site access are agreed in the quote.</p></div>
<div class="panel"><figure class="figure">${img('panels-crated', 'Crated steel wall panels ready to ship', { sizes: '(max-width: 900px) 100vw, 55vw' })}</figure></div>
</div></section>

<section class="section white rule-top"><div class="wrap">
<div class="cols2">
<div class="side">${label('2.2C · PANEL SIZES')}<h2>Sized to your plans, and to the truck.</h2></div>
<div class="main">
<p>We break your walls into panels where they make sense to build, lift and ship, and label each one with its place in the building.</p>
<dl class="dl three">
<div><dt>LONGEST PANEL</dt><dd>${guess('40 ft')}</dd></div>
<div><dt>TALLEST PANEL</dt><dd>${guess('12 ft')}</dd></div>
<div><dt>HEAVIEST CRATE</dt><dd>${guess('5,000 lb')}</dd></div>
</dl>
<p class="fine">${guess('Framed panels ship on our standard lead time; each added finish level adds about a week.')}</p>
<p>Laying out panels from a floor plan is the job of T-04, our panel planner, now in development. <a href="/tools/">The drawing set</a></p>
</div></div>
</div></section>
${ctaBand({ title: 'Send us the walls.', text: 'A floor plan is enough to start. Tell us the finish level and we come back with a panel schedule and a price.' })}
`;

const floors = `
${pageHead({
  crumbs: crumbsP('Floor systems'),
  sheet: '2.3 · FLOOR SYSTEMS',
  title: 'Floor systems.',
  lede: 'Steel floor joists by the piece, or assembled floor panels with service openings already formed in the joists. Flat, straight and stable.',
  figure: img('floor-panel', 'An assembled steel floor panel with punched joists on the factory floor', { eager: true, sizes: '(max-width: 900px) 100vw, 45vw' }),
})}
<section class="section gridbg"><div class="wrap split">
<div class="text">${label('2.3A · SIZE IT')}<h2>Floors, ceilings and mezzanines.</h2>
<p>The Joist Span Finder sizes floors for homes and cabins, attics and ceilings, offices, light industrial floors and mezzanines, from the published tables our engineers use. It gives you the joist, a takeoff and a rough material budget.</p>
<a class="btn" href="/tools/joist-span-finder/" style="align-self:flex-start">Open the Joist Span Finder</a></div>
<div class="panel">${label('WHAT A FLOOR TAKEOFF COUNTS')}<div style="height:14px"></div><ul class="ticks">
<li><b>Joists</b> at the spacing you choose: 12, 16 or 24 in on center.</li>
<li><b>Rim track</b> the same depth and thickness as the joist.</li>
<li><b>Solid blocking</b> cut from the joist profile.</li>
<li><b>Web stiffeners</b> where the tables call for them.</li>
</ul></div>
</div></section>
<section class="section"><div class="wrap">
<div class="cols2">
<div class="side">${label('FLOOR FEEL')}<h2>How firm should it feel?</h2></div>
<div class="main"><p>Most floors are sized to L/360. A firmer floor, sized to L/480, usually means the next joist size up, about 15% to 20% more for the floor joists.</p><p><a href="/library/l360-or-l480/">L/360 or L/480, explained</a> · <a href="/products/framing-members/">Joist profiles and weights</a></p></div>
</div>
</div></section>
${ctaBand({ title: 'Size the floor.', text: 'Three answers in: the joist, the takeoff and a rough budget out.', primary: ['/tools/joist-span-finder/', 'Open the span finder'], secondary: ['/quote/', 'Request a quote'] })}
`;

const trusses = `
${pageHead({
  crumbs: crumbsP('Roof trusses'),
  sheet: '2.4 · ROOF TRUSSES',
  title: 'Roof trusses.',
  lede: 'Trusses and rafters roll-formed and assembled to your spans and loads, delivered stacked and labeled.',
  figure: img('roof-trusses', 'Steel roof trusses seen from below inside the factory', { eager: true, sizes: '(max-width: 900px) 100vw, 45vw' }),
})}
<section class="section"><div class="wrap split">
<div class="text">${label('2.4A · FOR A QUOTE')}<h2>What we need to price a roof.</h2>
<ul class="ticks">
<li><b>Span and pitch</b>, with overhangs.</li>
<li><b>Spacing</b> and bearing conditions.</li>
<li><b>Loads</b>, including the ground snow load your building department sets.</li>
<li><b>Plans</b>, or a sketch with dimensions.</li>
</ul></div>
<div class="panel"><figure class="figure">${img('trusses-stacked', 'Assembled steel roof trusses stacked on the factory floor, each member printed with its part number', { sizes: '(max-width: 900px) 100vw, 55vw' })}<figcaption>TRUSSES STACKED FOR SHIPPING · FLORENCE</figcaption></figure></div>
</div></section>
<section class="section white rule-top"><div class="wrap">
<div class="cols2">
<div class="side">${label('2.4B · ENGINEERING')}<h2>Engineered for your roof.</h2></div>
<div class="main">
<p>Every truss package is designed for your spans, pitch, spacing and loads by a registered design professional, ours or yours, and the drawings go into your permit set.</p>
<p>Our ICC-ES report covers the members a truss is built from, not the truss as an assembly, so each design is engineered for its project.</p>
<p>${guess('A licensed engineer we work with seals our truss drawings, usually within two weeks of approved plans.')}</p>
<p>Counting trusses and weight from a span, pitch and spacing is the job of T-03, our truss estimator, now in development.</p>
</div></div>
</div></section>
${ctaBand({ title: 'Send us the roof.', text: 'Span, pitch, spacing and loads, or just the plans.' })}
`;

const decks = `
${pageHead({
  crumbs: crumbsP('Deck framing'),
  sheet: '2.5 · DECK FRAMING',
  title: 'Deck framing.',
  lede: 'Steel joists, rim track, ledger and blocking for a deck that stays flat. Sized in minutes in the span finder.',
  figure: deckPlan(),
})}
<section class="section"><div class="wrap">
<div class="cols2">
<div class="side">${label('2.5A · SNOW')}<h2>In Colorado, the snow sizes the deck.</h2></div>
<div class="main"><p>Your building department sets the ground snow load. Decks are sized for the greater of 40 psf or that load, so it can change the joist. Not sure? Choose Not sure in the span finder and we size for 70 psf.</p><p><a href="/library/snow-loads-and-decks/">Snow loads and decks</a></p></div>
</div>
<div class="cols2">
<div class="side">${label('2.5B · THE TAKEOFF')}<h2>What a deck takeoff counts.</h2></div>
<div class="main"><ul class="ticks">
<li><b>Joists</b>, rounded up, plus one to close the frame.</li>
<li><b>Rim track</b> the same depth and thickness as the joist.</li>
<li><b>Ledger</b> as its own line, when the deck is attached at the house.</li>
<li><b>Solid blocking</b> cut from the joist profile.</li>
<li><b>Web stiffeners</b>: 400S162-43, cut 1/2" shorter than the joist web.</li>
<li><b>Cross bridging</b> on request, and <b>point loads</b> flagged for our engineer.</li>
</ul>
<p>Beams, posts, connections and fasteners are not in the takeoff. Flat-pack panels, instead of individual components, are available.</p>
<p><a href="/library/reading-a-takeoff/">Reading a Mytikas takeoff</a></p></div>
</div>
</div></section>
<section class="section white rule-top"><div class="wrap">
<div class="cols2">
<div class="side">${label('2.5C · OUTDOORS')}<h2>Galvanized, and detailed to drain.</h2></div>
<div class="main">
<p>Our framing is galvanized: zinc on both faces protects the steel, and protects small cut edges too. Outdoors, the detailing matters as much as the coating: let water drain, keep steel off the ground and away from standing water, and separate it from treated lumber.</p>
<p><a href="/library/steel-outdoors/">Steel outdoors: coatings and exposure</a></p>
</div></div>
</div></section>
${ctaBand({ title: 'Size the deck.', text: 'Width, depth, snow load: the joist, the takeoff and a rough budget out.', primary: ['/tools/joist-span-finder/', 'Open the span finder'], secondary: ['/quote/', 'Request a quote'] })}
`;

const custom = `
${pageHead({
  crumbs: crumbsP('Custom components'),
  sheet: '2.6 · CUSTOM COMPONENTS',
  title: 'Custom components.',
  lede: 'Need something outside these lines? We make custom steel components and related framing materials to order.',
  figure: img('steel-coils', 'Coils of galvanized steel on the factory floor', { eager: true, sizes: '(max-width: 900px) 100vw, 45vw' }),
})}
<section class="section"><div class="wrap">
<div class="cols2">
<div class="side">${label('2.6A · WHOLE BUILDINGS')}<h2>Planning a whole building?</h2></div>
<div class="main"><p>Resort lodges and condominiums, workforce housing, clubhouses and amenity buildings: Mytikas Industries panelizes the whole building in the same factory, engineered by us or built to your engineer's drawings.</p><p><a href="https://www.mytikasindustries.com/custom">Custom buildings at Mytikas Industries</a></p></div>
</div>
</div></section>
<section class="section white rule-top"><div class="wrap">
<div class="cols2">
<div class="side">${label('2.6B · WHAT THE LINES CAN DO')}<h2>Made to order, from the same coil.</h2></div>
<div class="main">
<ul class="ticks">
<li><b>Studs and track</b> 3.5 to 8 in with a 1-5/8 in flange, 20 to 16 gauge, on the FRAMA 7600.</li>
<li><b>Studs and joists</b> 4 to 14 in with a 2 in flange, 16 to 12 gauge, on the FRAMA 7800.</li>
<li><b>Cut to length</b>, piece by piece, up to 60 ft for joists.</li>
<li><b>Formed at the machine:</b> service holes, fastener dimples, swages, notches, lip cuts and truss end cuts; joist-end tabs on 6, 8 and 12 in joists.</li>
<li><b>Labeled</b> with its part number as it is formed.</li>
</ul>
<p>${guess('No minimum on standard profiles. Custom runs start at 1,000 lineal feet, with 3 to 5 weeks lead time.')} Need a profile beyond this list? Ask; we will tell you straight whether the lines can make it.</p>
</div></div>
</div></section>
${ctaBand({ title: 'Tell us what you need.', text: 'A sketch, a sample or a drawing is enough to start.' })}
`;

export default [
  { path: '/products/', nav: 'products', sheet: '02 · PRODUCTS', title: 'Products', description: 'Light-gauge steel framing members, wall panels, floor systems, roof trusses, deck framing and custom components, roll-formed in Florence, Colorado.', body: overview, image: 'factory-floor-trusses' },
  { path: '/products/framing-members/', nav: 'products', sheet: '2.1 · FRAMING', title: 'Framing members', description: 'Steel studs, track, joists and headers, 20 to 12 gauge, cut, punched and labeled to your list. ICC-ES Certified under ESR-4576.', body: framing, image: 'punched-joists' },
  { path: '/products/wall-panels/', nav: 'products', sheet: '2.2 · WALLS', title: 'Wall panels', description: 'Steel wall panels assembled square in Florence and delivered ready to erect: framed, sheathed, insulated or finished.', body: walls, image: 'panels-line' },
  { path: '/products/floor-systems/', nav: 'products', sheet: '2.3 · FLOORS', title: 'Floor systems', description: 'Steel floor joists by the piece, or floor panels with service openings formed. Size them free in the Joist Span Finder.', body: floors, image: 'floor-panel' },
  { path: '/products/roof-trusses/', nav: 'products', sheet: '2.4 · ROOFS', title: 'Roof trusses', description: 'Steel roof trusses and rafters roll-formed and assembled to your spans and loads, delivered stacked and labeled.', body: trusses, image: 'roof-trusses' },
  { path: '/products/deck-framing/', nav: 'products', sheet: '2.5 · DECKS', title: 'Deck framing', description: 'Steel deck joists, rim track, ledger and blocking, sized for Colorado snow in the free Joist Span Finder.', body: decks },
  { path: '/products/custom-components/', nav: 'products', sheet: '2.6 · CUSTOM', title: 'Custom components', description: 'Custom light-gauge steel components and framing materials made to order in Florence, Colorado.', body: custom, image: 'steel-coils' },
];
