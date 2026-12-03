import { label, pageHead, ctaBand, ph, guess, stub, crumbs } from '../layout.mjs';
import { LIBRARY_INDEX, libraryTable } from './home.mjs';
import { cSection } from './drawings.mjs';

const WARNING = `<div class="warning-box"><strong>Not for construction.</strong> The Library explains how things work. It is not an engineering design. A licensed engineer must review and approve all framing before it is built.</div>`;

function article({ no, type = 'GUIDE', slug, title, lede, related = [], body }) {
  const head = `<header class="page-head gridbg"><div class="wrap"><div class="text">${crumbs([['/library/', 'Library'], ['', title.replace(/[.:?]$/, '')]])}${label(`${no} · ${type}`)}<h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}</div></div></header>`;
  const aside = `<aside>${label(`SHEET ${no}`)}<p class="fine">Written by Mytikas Steel<br>Checked by ${ph('engineer name')}<br>${'REV 0.1 · DEC 2026'}</p>${
    related.length ? `<div class="stack" style="gap:8px">${label('RELATED')}${related.map(([href, t]) => `<a class="link" href="${href}" style="font-size:15px">${t}</a>`).join('')}</div>` : ''
  }</aside>`;
  return { path: `/library/${slug}/`, nav: 'library', sheet: `${no} · LIBRARY`, title: title.replace(/[.:?]$/, ''), description: lede, body: `${head}<div class="wrap article">${aside}<div class="body">${body}</div></div>${ctaBand({ title: 'Size it, then send it.', text: 'The span finder puts these rules to work: the joist, a takeoff and a rough budget.', primary: ['/tools/joist-span-finder/', 'Open the span finder'], secondary: ['/quote/', 'Request a quote'] })}` };
}

const ssma = article({
  no: '3.1',
  slug: 'reading-an-ssma-code',
  title: 'Reading an SSMA code.',
  lede: 'Every light-gauge steel member has a name like 600S200-54. Four parts, read left to right, tell you its size, shape and thickness.',
  related: [['/library/gauge-and-mils/', 'Gauge, mils and what each carries'], ['/products/framing-members/', 'Framing members']],
  body: `
<div class="code"><span>600<small>WEB 6.00 IN</small></span><span class="hot">S<small>SHAPE</small></span><span>200<small>FLANGE 2.00 IN</small></span><span>-54<small>54 MIL</small></span></div>
<p>The naming system was set by the Steel Stud Manufacturers Association (SSMA), and the whole industry uses it, so a member from us reads the same as a member from anyone else.</p>
<h2>The four parts.</h2>
<ol>
<li><b>Web depth</b>, in hundredths of an inch. 600 is 6.00 in; 1200 is 12.00 in.</li>
<li><b>Shape.</b> S is a stud or joist: a C-section with lips on its flanges. T is track: a U-shape with no lips, used as top and bottom plates and as rim track. U is a channel; F is furring.</li>
<li><b>Flange width</b>, in hundredths of an inch. 162 is 1.62 in (the 1-5/8 in flange); 200 is 2.00 in.</li>
<li><b>Thickness</b>, in mils: thousandths of an inch of bare steel. 54 is 0.054 in minimum.</li>
</ol>
<div style="max-width:240px">${cSection({ size: 240 })}</div>
<h2>On a Mytikas job.</h2>
<ul>
<li><b>600S200-54</b>: a 6 in joist with 2 in flanges, 54 mil. Our deck and floor joists use the 2 in flange.</li>
<li><b>600T200-54</b>: the rim track for it, the same depth and thickness as the joist.</li>
<li><b>400S162-43</b>: the web stiffener we use at supports, 4 in deep, 43 mil.</li>
</ul>
<p class="callout">What the name does not say: the steel grade (33 or 50 ksi) and the coating. On our members both are printed on the steel itself, next to the profile.</p>
${WARNING}`,
});

const MILS = [
  [18, '25', '0.018', '0.0188'],
  [27, '22', '0.027', '0.0283'],
  [30, '20 (drywall)', '0.030', '0.0312'],
  [33, '20 (structural)', '0.033', '0.0346'],
  [43, '18', '0.043', '0.0451'],
  [54, '16', '0.054', '0.0566'],
  [68, '14', '0.068', '0.0713'],
  [97, '12', '0.097', '0.1017'],
  [118, '10', '0.118', '0.1242'],
];

const gauge = article({
  no: '3.2',
  slug: 'gauge-and-mils',
  title: 'Gauge, mils and what each carries.',
  lede: 'Gauge is the name people say. Mils are the number engineers specify. Here is how they line up.',
  related: [['/library/reading-an-ssma-code/', 'Reading an SSMA code'], ['/products/framing-members/', 'Joist profiles and weights']],
  body: `
<p>A mil is a thousandth of an inch. In steel framing it is the minimum thickness of the bare steel, before the zinc coating. Gauge is the older trade name for the same thing; it is still how most people talk, so we print both.</p>
<div class="table-scroll"><table class="spec">
<thead><tr><th>MILS</th><th>REFERENCE GAUGE</th><th class="num">MINIMUM (IN)</th><th class="num">DESIGN (IN)</th></tr></thead>
<tbody>${MILS.map(([m, g, min, d]) => `<tr${m >= 33 && m <= 97 ? '' : ' class="muted"'}><td class="mono">${m}</td><td>${g}</td><td class="num">${min}</td><td class="num">${d}</td></tr>`).join('')}</tbody>
</table></div>
<p class="table-note">Design thickness is the minimum divided by 0.95. Our framing runs 20 to 12 gauge (dark rows). Our joists are 54, 68 and 97 mil.</p>
<h2>What thicker buys you.</h2>
<p>For the same depth, a thicker joist spans farther and carries more, and it weighs more. Going deeper usually buys more span per pound than going thicker, which is why the span finder ranks the lightest joist that works first.</p>
<p class="callout">Say "54 mil (16 gauge)" on a drawing or an order and nobody will be confused.</p>
${WARNING}`,
});

const feel = article({
  no: '3.3',
  slug: 'l360-or-l480',
  title: 'L/360 or L/480: how firm should the floor feel?',
  lede: 'Two numbers decide how much a floor moves when people walk on it. Here is what they mean, in inches.',
  related: [['/products/floor-systems/', 'Floor systems'], ['/tools/joist-span-finder/', 'Joist span finder']],
  body: `
<p>L is the span in inches. L/360 means the floor may move no more than the span divided by 360 under its live load: people, furniture, snow on a deck. L/480 allows less movement, so the floor feels firmer.</p>
<dl class="dl three">
<div><dt>14 FT SPAN</dt><dd>168 in</dd></div>
<div><dt>AT L/360</dt><dd>0.47 in</dd></div>
<div class="hot"><dt>AT L/480</dt><dd>0.35 in</dd></div>
</dl>
<h2>Which to choose.</h2>
<p>L/360 is the common minimum for floors and decks. Choose L/480 when bounce matters to the people using the floor, or when a finish calls for it: tile and stone makers publish their own limits, so check them.</p>
<p class="callout">Firmer usually means the next joist size up, about 15% to 20% more for the floor joists.</p>
<p>Every table we use also limits total-load movement to L/240. The span finder lets you pick L/360 or L/480 and shows the joist for each.</p>
${WARNING}`,
});

const snow = article({
  no: '3.4',
  slug: 'snow-loads-and-decks',
  title: 'Snow loads and decks in Colorado.',
  lede: 'A deck in Colorado is often sized by its snow, not by the people on it. Here is how the span finder handles it.',
  related: [['/products/deck-framing/', 'Deck framing'], ['/library/point-loads/', 'Point loads']],
  body: `
<p>Your building department sets the ground snow load for your address. It is a number in pounds per square foot (psf), and it rises with elevation.</p>
<p>Decks are sized for the greater of 40 psf or that load, so it can change the joist. In the span finder you choose the snow load before you see a joist. Not sure? Choose Not sure and we size for 70 psf.</p>
<h2>Where snow piles up.</h2>
<p>Snow that slides off a roof, or drifts against a wall, can load part of a deck far more than the ground value. If your deck sits under a roof edge or beside a tall wall, tell us; our team will coordinate with our engineer (or yours).</p>
<p>${ph('Engineer to confirm for Pikes Peak Regional Building and other departments: the greater of live and snow load, or the two combined.')}</p>
${WARNING}`,
});

const blocking = article({
  no: '3.5',
  slug: 'blocking-and-bridging',
  title: 'Solid blocking and cross bridging.',
  lede: 'Joists want to twist. Blocking and bridging stop them. Here is what we use and when.',
  related: [['/library/reading-a-takeoff/', 'Reading a Mytikas takeoff'], ['/products/deck-framing/', 'Deck framing']],
  body: `
<p>A tall, thin joist under load wants to roll over. Sheathing fastened to the top flange holds the top. Something has to hold the rest.</p>
<h2>Solid blocking.</h2>
<p>Short pieces cut from the joist profile, fastened between neighboring joists in a row. Our takeoffs add a row of solid blocking so no part of a span runs more than 8 ft without one.</p>
<h2>Cross bridging.</h2>
<p>Cross bridging (also called X-bridging) is pairs of diagonal pieces between neighboring joists that keep them from twisting. We use solid blocking instead, which does the same job. If your job calls for cross bridging, check the box in the span finder and we will add it in.</p>
<h2>The bottom flange.</h2>
<p>With sheathing on the top flange only, the bottom flange needs bracing too: bridging at no more than 8 ft on center, per the tables we use.</p>
${WARNING}`,
});

const point = article({
  no: '3.6',
  slug: 'point-loads',
  title: 'Point loads: the hot tub question.',
  lede: 'Span tables assume the load is spread evenly. A hot tub is not.',
  related: [['/library/snow-loads-and-decks/', 'Snow loads and decks'], ['/tools/joist-span-finder/', 'Joist span finder']],
  body: `
<p>Every span in our tables is for a uniform load: the same pounds on every square foot. A point load puts a lot of weight in one place. A filled hot tub with people in it weighs several thousand pounds on a few square feet.</p>
<h2>Common point loads.</h2>
<ul>
<li>Hot tubs and planters.</li>
<li>Posts carrying a roof, a pergola or a floor above.</li>
<li>The end of a beam resting on the joists.</li>
<li>Heavy equipment, safes, water tanks.</li>
</ul>
<p class="callout">Need point loads? Check the box in the span finder and our team will coordinate with our engineer (or yours) to make sure the design is right.</p>
${WARNING}`,
});

const takeoff = article({
  no: '3.7',
  slug: 'reading-a-takeoff',
  title: 'Reading a Mytikas takeoff.',
  lede: 'What the span finder counts, how it counts it, and what the budget does and does not include.',
  related: [['/library/blocking-and-bridging/', 'Blocking and bridging'], ['/products/deck-framing/', 'Deck framing']],
  body: `
<div class="table-scroll"><table class="spec">
<thead><tr><th>LINE</th><th>HOW WE COUNT IT</th></tr></thead>
<tbody>
<tr><td>Joists</td><td>Width in inches ÷ spacing, rounded up, plus one to close the frame. Each cut to the span.</td></tr>
<tr><td>Rim track</td><td>The same depth and thickness as the joist, named to match: 1000T200-54 for a 1000S200-54 joist.</td></tr>
<tr><td>Ledger</td><td>Its own line, when a deck is attached at the house.</td></tr>
<tr><td>Solid blocking</td><td>Cut from the joist profile; enough rows that no run is longer than 8 ft.</td></tr>
<tr><td>Web stiffeners</td><td>400S162-43, cut 1/2 in shorter than the joist web, where the tables call for them.</td></tr>
<tr><td>Cross bridging</td><td>Added by our team when you check the box.</td></tr>
</tbody></table></div>
<h2>The budget.</h2>
<p>Steel only, at today's price, cut to length and punched. The higher figure adds 5% for contingency. Delivery and sales tax are not included; flat-pack panels (versus individual components) are available. Our team confirms the price against your plans.</p>
<h2>Not in the takeoff.</h2>
<p>Beams, posts, connections and fasteners. ${ph('Hardware and fastener rules to add, from Eric.')}</p>
<p>You can download any takeoff as a spreadsheet file from the span finder.</p>
${WARNING}`,
});

const icc = article({
  no: '3.8',
  type: 'SPEC',
  slug: 'icc-es-esr-4576',
  title: 'ICC-ES Certified: what ESR-4576 covers.',
  lede: 'An evaluation report is how a building official knows a product meets the code. Ours covers our studs, tracks and joists.',
  related: [['/products/framing-members/', 'Framing members'], ['/the-line/', 'The Line']],
  body: `
<p>ICC Evaluation Service (ICC-ES) reviews products against the building codes and publishes what it finds as an evaluation report. Building officials use those reports to approve products on a job.</p>
<h2>What our report covers.</h2>
<p>Our cold-formed steel studs, tracks and joists are listed in ICC-ES Evaluation Report ESR-4576, evaluated under the 2021, 2018, 2015 and 2012 International Building Code and International Residential Code, and made in Florence under a quality program inspected by ICC-ES.</p>
<p><a href="https://icc-es.org/wp-content/uploads/report-directory/ESR-4576.pdf" rel="noopener">Read ESR-4576 at icc-es.org</a></p>
<h2>The details engineers ask for.</h2>
<ul>
<li><b>Listing.</b> The report is held by Howick, the maker of our roll-formers; Mytikas Industries, Florence, Colorado, is an additional listee, added in the June 2026 revision.</li>
<li><b>Members.</b> Load-bearing and non-load-bearing wall studs, tracks and deflection tracks, and joists.</li>
<li><b>Steel.</b> ASTM A1003 or A653 structural steel, 33, 50 or 80 ksi, with at least a G60 or AZ50 coating.</li>
<li><b>Current.</b> Reissued February 2026 and revised June 2026, under an active compliance program; renewal is due February 2027.</li>
</ul>
<h2>Panels and trusses.</h2>
<p>The report covers individual members, not assemblies. Panels and trusses built from listed members are designed for each project by a registered design professional, and their plans and calculations go with your permit.</p>
<p>See ICC-ES Evaluation Report ESR-4576 at www.icc-es.org.</p>
${WARNING}`,
});

const outdoors = article({
  no: '3.9',
  slug: 'steel-outdoors',
  title: 'Steel outdoors: coatings and exposure.',
  lede: 'How galvanized framing holds up outside, and the details that keep it that way.',
  related: [['/products/deck-framing/', 'Deck framing'], ['/library/icc-es-esr-4576/', 'What ESR-4576 covers']],
  body: `
<p>Galvanized steel is coated in zinc. The zinc weathers first, and slowly, protecting the steel under it, and it keeps protecting small cut edges and scratches close by.</p>
<h2>Reading a coating designation.</h2>
<p>G60 and G90 name the weight of zinc on both faces together: G60 is 0.60 oz per square foot, G90 is 0.90. More zinc means a longer life in the same exposure. AZ50 is an aluminum-zinc coating in the same family.</p>
<p>Our ICC-ES report calls for at least G60 (or AZ50) on structural members. The marking on our studs, shown on our framing page, reads G90. ${guess('G90 is our standard on every member we roll, deck framing included.')}</p>
<h2>The details matter as much as the zinc.</h2>
<ul>
<li><b>Let it drain.</b> Detail the frame so water runs off and out; nothing should hold water.</li>
<li><b>Keep it up.</b> Keep steel above grade, out of soil and away from standing water.</li>
<li><b>Separate it from treated lumber.</b> Copper-based wood preservatives attack zinc. Put a barrier between treated wood and steel.</li>
<li><b>Match the fasteners.</b> Use corrosion-resistant screws suited to the exposure.</li>
<li><b>Touch up field cuts</b> and scratches with zinc-rich paint.</li>
<li><b>Watch for salt.</b> De-icing salt and coastal air shorten coating life. Tell us, and we will talk through a heavier coating.</li>
</ul>
<p class="callout">Your engineer and building department set the requirement for your exposure; we build to it.</p>
${WARNING}`,
});

const wood = article({
  no: '3.10',
  slug: 'wood-to-steel',
  title: 'Switching from wood to steel.',
  lede: 'For framers who know lumber: what stays the same, what changes, and how we make the switch easy.',
  related: [['/library/reading-an-ssma-code/', 'Reading an SSMA code'], ['/library/reading-a-takeoff/', 'Reading a Mytikas takeoff']],
  body: `
<h2>What stays the same.</h2>
<p>The plans, the layout, the spacing (16 or 24 in on center) and the order you build in. A wall is still studs between a top and a bottom plate; a floor is still joists on a rim.</p>
<h2>What changes.</h2>
<ul>
<li><b>Names.</b> Members are named by size, shape and thickness, like 600S162-54, not 2x6. <a href="/library/reading-an-ssma-code/">How to read them</a></li>
<li><b>Plates become track.</b> Studs sit in a U-shaped track at the top and bottom of the wall.</li>
<li><b>Screws, not nails.</b> Connections are made with self-drilling screws and a screw gun. ${guess('Most framing connections take #8 or #10 self-drilling screws, heavier members #12; your engineer sets the pattern.')}</li>
<li><b>The holes are already there.</b> Service holes are punched at the machine. Electricians and plumbers run through them, with bushings or grommets where wiring passes through steel.</li>
<li><b>Little to cut.</b> We cut every member to length. Where you must cut, use aviation snips or a metal-cutting saw, wear eye and hand protection, and touch up the cut with zinc-rich paint.</li>
<li><b>No sorting the pile.</b> Steel does not crown, twist or shrink, so every stud is straight and walls stay flat.</li>
</ul>
<h2>Talking to the inspector.</h2>
<p>Bring the engineer's stamped drawings and our ICC-ES report, ESR-4576. <a href="/library/icc-es-esr-4576/">What it covers</a></p>
<h2>Tools that help.</h2>
<p>The Joist Span Finder sizes decks and floors today. A wood-to-steel converter (T-06, proposed for switchtosteel.com) would turn the lumber on your plans into the steel member that does the same job, and the Sheet series films will show each step on our floor.</p>
${WARNING}`,
});

const index = {
  path: '/library/',
  nav: 'library',
  sheet: '03 · LIBRARY',
  title: 'Library',
  description: 'Light-gauge steel framing explained in plain words: SSMA codes, gauge and mils, floor feel, snow loads, blocking, point loads and takeoffs.',
  body: `${pageHead({ crumbs: [['', 'Library']], sheet: 'SHEET 03 · LIBRARY', title: 'Specifications, in plain words.', lede: 'How every part is named, how to read it, and how it holds up. Written for the newcomer, checked by the people who make it.' })}
<section class="section"><div class="wrap">${libraryTable(LIBRARY_INDEX)}<p class="table-note">GUIDE: how it works · SPEC: what is certified · PLANNED: next sheets; the team picks the order</p></div></section>
${ctaBand()}`,
};

export default [index, ssma, gauge, feel, snow, blocking, point, takeoff, icc, outdoors, wood];
