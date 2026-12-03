import { img, label, sheetHead, pageHead, ctaBand, ph, guess, stub, SITE } from '../layout.mjs';
import { SPAN_TABLES } from '../../src/data.js';
import { joistPerFt, stiffenerPerFt, STIFFENER } from '../../src/project.js';
import { TOOL_CARDS } from './home.mjs';
import { rollerMarks } from './drawings.mjs';

const film = ({ src, poster, title, text, length, status = 'CURRENT CUT' }) => `<article class="film">
<div class="frame">${img(poster, `Still from the film ${title}`, { sizes: '(max-width: 900px) 100vw, 420px' })}<button class="play" type="button" data-film="/assets/video/${src}.mp4" aria-label="Play ${title}, ${length}"><span></span></button></div>
<div class="inner"><h3>${title}</h3><p>${text}</p></div>
<div class="foot"><span>FILM · ${length}</span><span class="status">${status}</span></div>
</article>`;

const concept = ({ code, title, opens, turn, still }) => `<article class="film concept">
<div class="frame">${still ? img(still, '', { sizes: '(max-width: 900px) 100vw, 420px' }) : ''}<div class="slate"><span class="label">${code} · OPENS AS</span><span class="line" aria-hidden="true"></span><span class="opens">${opens}</span></div></div>
<div class="inner"><h3>${title}</h3><p>${turn}</p></div>
<div class="foot"><span>REVEAL FILM</span><span class="status">CONCEPT</span></div>
</article>`;

// ---------- Tools ----------
const tools = `
${pageHead({
  crumbs: [['', 'Tools']],
  sheet: 'SHEET 01 · TOOLS',
  title: 'The drawing set.',
  lede: 'Free tools for builders, GCs and engineers. Each one gives a rough answer fast, then hands it to the people who make it.',
})}
<section class="section"><div class="wrap"><div class="cards">${TOOL_CARDS(true)}</div>
<p class="fine mt-24">${ph('Which proposed tools to build, and in what order: CMO decision.')}</p></div></section>
<section class="section white rule-top"><div class="wrap">
<div class="cols2">
<div class="side">${label('HOW THEY WORK')}<h2>Published tables, plain answers.</h2></div>
<div class="main"><ul class="ticks">
<li><b>From the source.</b> Spans come from the published design tables our engineers use, and every tool names its source.</li>
<li><b>Rough, on purpose.</b> Results are for planning and pricing. Not for construction: a licensed engineer must approve all framing.</li>
<li><b>Hand it over.</b> Send a result to our team in one step; we confirm sizes and price against your plans.</li>
<li><b>Yours to keep.</b> Copy a link, print a spec sheet or download the takeoff. We contact you only when you ask us to.</li>
</ul></div></div>
</div></section>
${ctaBand({ title: 'Start with the joists.', text: 'Decks, floors and ceilings: the joist, a takeoff and a rough budget in a few answers.', primary: ['/tools/joist-span-finder/', 'Open the span finder'], secondary: ['/quote/', 'Request a quote'] })}
`;

// ---------- The Line ----------
const line = `
<section class="bleed" style="border-top:0">
<figure>${img('howick-rollers', 'Forming rolls and drive gears inside our Howick FRAMA roll-former', { eager: true, sizes: '(max-width: 900px) 100vw, 55vw' })}${rollerMarks()}</figure>
<div class="text">
${label('SHEET 04 · THE LINE')}
<h1 style="font-size:56px;line-height:1.02;letter-spacing:-0.03em">Formed, punched and cut in one pass.</h1>
<p>When we invested in our light-gauge steel line, we picked the Bugatti of roll formers: Howick FRAMA. Precise, capable and fast, it forms, punches, marks and cuts every piece in one pass, so your job arrives on time and to the mil.</p>
<p class="fine">Bugatti is a registered trademark of Bugatti International S.A. Mytikas is not affiliated with or endorsed by Bugatti.</p>
</div>
</section>

<section class="section"><div class="wrap">
${sheetHead({ sheet: '4.1 · WHAT THE MACHINE DOES', title: 'Nobody measures it. Nobody cuts it.', lede: 'A roll-former shapes flat steel into a framing member by passing it through a series of rollers. Ours does more than shape it. Working from a digital file of the building, it also:' })}
<ol class="steps">
<li><h3>Cuts</h3><p>every member to its exact length.</p></li>
<li><h3>Punches</h3><p>the service holes for wiring and plumbing.</p></li>
<li><h3>Dimples</h3><p>the fastener locations.</p></li>
<li><h3>Swages and notches</h3><p>and makes the lip cuts where members meet.</p></li>
<li><h3>Prints</h3><p>a part number on every piece.</p></li>
</ol>
</div></section>

<section class="telemetry" aria-label="Line figures"><div class="wrap">
<div class="cell"><span class="bar"></span>${label('ACCURACY')}<p class="fig">0.5<small>mm</small></p><p class="note">Every member, formed to within half a millimeter</p></div>
<div class="cell"><span class="bar"></span>${label('FRAMA 7800 · JOISTS')}<p class="fig">2,460<small>ft/hr</small></p><p class="note">Up to; 6 to 14 in joists</p></div>
<div class="cell"><span class="bar"></span>${label('FRAMA 7600 · STUDS, TRUSSES')}<p class="fig">2,624<small>ft/hr</small></p><p class="note">Up to; 3 to 8 in members, 13 forming stages</p></div>
<div class="cell"><span class="bar"></span>${label('LINES')}<p class="fig">2</p><p class="note">Howick roll-forming lines in Florence</p></div>
</div></section>
<div class="wrap"><p class="fine" style="padding:14px 0">Line speeds and ranges are Howick's published maximums for each model (<a class="link" href="https://www.howickltd.com/machines/frama-machines" rel="noopener">howickltd.com</a>); real output varies with the part. Our two lines run the profiles listed under ICC-ES ESR-4576: 3.5 to 8 in studs and track on the 7600, 4 to 14 in members on the 7800.</p></div>

<section class="loop" aria-label="From coil to component">
<video autoplay muted loop playsinline preload="metadata" poster="/assets/img/poster-coil-to-component.webp" aria-label="Steel moving through the roll-former, punched, cut and assembled into panels and trusses"><source src="/assets/video/loop-coil-to-component.mp4" type="video/mp4"></video>
${img('poster-coil-to-component', 'Steel coils on the factory floor', { cls: 'still' })}
<div class="cap">${label('4.2 · COIL TO COMPONENT', 'on-dark')}<strong>One continuous pass.</strong></div>
</section>

<section class="section"><div class="wrap">
<div class="cols2">
<div class="side">${label('4.3 · WHY IT MATTERS')}<h2>The tenth matches the first.</h2></div>
<div class="main"><ul class="ticks">
<li><b>Accuracy.</b> A frame built from identical, labeled parts goes together the way it was drawn. Walls are flat and openings are square before any finish goes on.</li>
<li><b>Speed.</b> Holes and fastener locations are already in the steel, which cuts labor on our floor and on your job site.</li>
<li><b>Less waste.</b> Every member is cut to length at the machine, which limits cutting in the field.</li>
<li><b>Consistency.</b> The tenth building matches the first, because it is made from the same file.</li>
</ul></div></div>
<div class="cols2">
<div class="side">${label('4.4 · THE FACTORY')}<h2>120,000 sq ft beside the Arkansas River.</h2></div>
<div class="main"><p>Our factory in Florence, Colorado, was a dormant industrial campus. We replaced the roofs, the power and the fire suppression, rebuilt the production floor and installed two Howick lines. Galvanized American steel coil comes in one end; studs, track, joists and trusses leave cut to length, punched and labeled.</p>
<p>Our studs, tracks and joists are made under a quality program inspected by ICC-ES. Factory visits are by appointment.</p></div>
</div>
</div></section>

<section class="section white rule-top"><div class="wrap">
<div class="photo-row">
<figure class="figure">${img('howick-lines', 'The Howick roll-forming lines on the factory floor', { sizes: '(max-width: 900px) 100vw, 420px' })}<figcaption>THE LINES · FLORENCE</figcaption></figure>
<figure class="figure">${img('roll-forming-stations', 'Roll-forming stations along the line', { sizes: '(max-width: 900px) 100vw, 420px' })}<figcaption>FORMING STATIONS</figcaption></figure>
<figure class="figure">${img('howick-operator', 'An operator checks a member as it leaves the machine', { sizes: '(max-width: 900px) 100vw, 420px' })}<figcaption>MARKED AT THE MACHINE</figcaption></figure>
</div>
</div></section>

<section class="section"><div class="wrap">
${sheetHead({ sheet: '4.5 · FILM', title: 'See it run.' })}
<div class="films">
${film({ src: 'howick-advantage', poster: 'poster-howick-advantage', title: 'The Howick advantage', text: 'Framing roll-formed to within half a millimeter. Ed Libby, Chief Construction Officer.', length: '0:39' })}
${film({ src: 'coil-to-component', poster: 'poster-coil-to-component', title: 'From coil to component', text: 'Steel coil in, finished framing out.', length: '0:23' })}
</div>
</div></section>

<section class="section white rule-top"><div class="wrap">
<div class="cols2">
<div class="side">${label('4.6 · QUALITY')}<h2>Written down, and inspected.</h2></div>
<div class="main">
<p>Our quality manual covers studs, tracks, deflection tracks and joists on both lines. ICC-ES inspects the program; the qualifying inspection was on May 19, 2026.</p>
<ul class="ticks">
<li><b>Coil in.</b> Every coil's mill certificate is checked before its steel is run.</li>
<li><b>Machines calibrated</b> on a schedule, and every calibration logged.</li>
<li><b>Members measured</b> against their profile dimensions.</li>
<li><b>Packaging checked</b> before an order ships.</li>
<li><b>Complaints logged</b> and answered; preventive maintenance on a schedule.</li>
</ul>
<p>${guess('Every member is held to 0.5 mm on hole positions and 1 mm on overall dimensions, to our profile drawings.')}</p>
</div></div>
<div class="cols2">
<div class="side">${label('4.7 · CAPACITY')}<h2>What the line can carry.</h2></div>
<div class="main">
<dl class="dl three">
<div><dt>SHIFTS</dt><dd>${guess('1 a day')}</dd></div>
<div><dt>LINE HOURS</dt><dd>${guess('40 a week')}</dd></div>
<div><dt>TYPICAL OUTPUT</dt><dd>${guess('150,000+ lf a month')}</dd></div>
</dl>
<p class="fine">${guess('Both lines, one shift. A second shift roughly doubles it; tell us early and we plan line time for your program.')}</p>
</div></div>
</div></section>
${ctaBand({ title: 'Put the line to work.', text: 'Send the plans or a cut list. We come back with profile, gauge, price and schedule.', mark: true })}
`;

// ---------- Builders and GCs ----------
const builders = `
${pageHead({
  crumbs: [['', 'Builders and GCs']],
  sheet: 'SHEET 07 · BUILDERS AND GCS',
  title: 'For the people holding the tape.',
  lede: 'Size it, order it, build it. Members labeled in the order you need them, holes already punched, panels ready to erect.',
  figure: img('crew-panels', 'A crew assembling steel wall panels on the factory floor', { eager: true, sizes: '(max-width: 900px) 100vw, 45vw' }),
})}
<section class="section"><div class="wrap">
<div class="cols2">
<div class="side">${label('7.1 · BUILDERS AND MAKERS')}<h2>The size, the part and the price, fast.</h2></div>
<div class="main"><ul class="ticks">
<li><b>Size it free.</b> The span finder gives you the joist, a takeoff and a rough budget for a deck, floor or ceiling.</li>
<li><b>Order by the piece.</b> Studs, track and joists by profile, gauge and length. No drawings required.</li>
<li><b>Names you know.</b> Standard SSMA names on every takeoff, and the profile printed on every member.</li>
<li><b>Cut to length.</b> Up to 60 ft for joists. No cutting on site.</li>
</ul></div></div>

<div class="cols2" id="superintendents">
<div class="side">${label('7.2 · GCS AND SUPERINTENDENTS')}<h2>A schedule you can hold.</h2></div>
<div class="main"><ul class="ticks">
<li><b>In build order.</b> Members and panels arrive labeled and in the order you put them up.</li>
<li><b>Holes already there.</b> Service openings are formed at the machine, so trades are not drilling steel on site.</li>
<li><b>Ready to erect.</b> Panels arrive squared, from framed to finished.</li>
<li><b>Known ship times.</b> Small jobs typically ship in two to four weeks; many larger projects in under 30 days.</li>
<li><b>Rail or truck.</b> Delivery, unloading and site access agreed in the quote.</li>
</ul></div></div>

<div class="cols2">
<div class="side">${label('7.3 · FOR A QUOTE')}<h2>What to send us.</h2></div>
<div class="main"><ul class="ticks">
<li>Location, intended use and approximate quantities.</li>
<li>Drawings, specified member profiles and design loads.</li>
<li>Framed, sheathed, insulated or finished panel scope.</li>
<li>Target schedule, site access and unloading responsibilities.</li>
</ul><p><a href="/quote/">Request a quote</a> · <a href="/tools/joist-span-finder/">Size it first</a></p></div></div>
</div></section>

<section class="section white rule-top"><div class="wrap">
${sheetHead({ sheet: '7.4 · TRADE DESK', title: 'Built for repeat work.', lede: 'What a builder who orders from us every month should have. Planned; the team picks what ships first.' })}
<div class="cards">
<div class="card planned"><span class="inner"><h3>Trade accounts</h3><p>Account pricing, terms and one named contact for builders who order often. Call (719) 258-9891 to start one. ${ph('Terms and credit application: Eric')}</p></span><span class="foot"><span>7.4A</span><span class="status">BY PHONE</span></span></div>
<div class="card"><span class="inner"><h3>Part numbers</h3><p>One part number per member, on the quote, the label and the invoice: MS- plus the industry (SSMA) name, so a 6 in, 54 mil joist is MS-600S200-54.</p></span><span class="foot"><span>7.4B</span><span class="status live">SET</span></span></div>
<a class="card" href="/builders/price-list/"><span class="inner"><h3>Price list</h3><p>Dated prices per foot for our standard joists and track, steel only, cut and punched, by part number.</p></span><span class="foot"><span>7.4C</span><span class="status live">LIVE · DEC 2026</span></span></a>
<div class="card planned"><span class="inner"><h3>Estimator feed</h3><p>Every span finder takeoff already downloads as a spreadsheet file your estimating software can read. ${ph('Other formats on request')}</p></span><span class="foot"><span>7.4D</span><span class="status">LIVE · CSV</span></span></div>
<div class="card planned"><span class="inner"><h3>Hardware and fasteners</h3><p>Clips, screws and connectors listed with each package, so the order arrives complete. ${ph('Hardware rules: Eric')}</p></span><span class="foot"><span>7.4E</span><span class="status">PENDING ERIC</span></span></div>
<div class="card planned"><span class="inner"><h3>Install guides</h3><p>One-page field guides and Sheet-series films for crews new to steel, starting with reading a takeoff. <a href="/library/wood-to-steel/">Switching from wood</a></p></span><span class="foot"><span>7.4F</span><span class="status">IN PROGRESS</span></span></div>
</div>
</div></section>

<section class="section"><div class="wrap">
<div class="roles">
<div>${label('STEEL YARDS AND SUPPLIERS')}<h3>Stud and track by the bundle.</h3><p>Custom lengths and printed part numbers, roll-formed in Colorado.</p></div>
<div>${label('OWNER-BUILDERS')}<h3>Framing cut to your plans.</h3><p>Every member labeled, so the frame goes together the way it was drawn.</p></div>
<div>${label('ENGINEERS AND ARCHITECTS')}<h3>Design values and the paper trail.</h3><p>ICC-ES ESR-4576, published span sources, and our engineers on call for details. <a href="/library/">The Library</a></p></div>
</div>
</div></section>
${ctaBand()}
`;

// ---------- Developers and executives ----------
const developers = `
${pageHead({
  crumbs: [['', 'Developers and executives']],
  sheet: 'SHEET 08 · DEVELOPERS AND EXECUTIVES',
  title: 'Repeatable, on a factory schedule.',
  lede: 'Wall, floor and roof panels made the same way every time, from one factory under one roof, with the paper trail to match.',
  figure: img('factory-aerial', 'The Mytikas factory campus in Florence, Colorado, from the air', { eager: true, sizes: '(max-width: 900px) 100vw, 45vw' }),
})}
<section class="telemetry" aria-label="In five figures"><div class="wrap">
<div class="cell"><span class="bar"></span>${label('FACTORY')}<p class="fig">120,000<small>sq ft</small></p><p class="note">Florence, Colorado, under one roof</p></div>
<div class="cell"><span class="bar"></span>${label('ROLL-FORMING LINES')}<p class="fig">2</p><p class="note">Howick FRAMA</p></div>
<div class="cell"><span class="bar"></span>${label('CERTIFICATION')}<p class="fig" style="font-size:34px">ESR-4576</p><p class="note">ICC-ES Certified studs, tracks and joists</p></div>
<div class="cell"><span class="bar"></span>${label('LARGER PROJECTS')}<p class="fig">&lt; 30<small>days</small></p><p class="note">Many ship in under 30 days</p></div>
</div></section>

<section class="section"><div class="wrap">
<div class="cols2">
<div class="side">${label('8.1 · LOWER RISK')}<h2>Why a steel program is easier to underwrite.</h2></div>
<div class="main"><ul class="ticks">
<li><b>ICC-ES Certified.</b> Our studs, tracks and joists are listed in ICC-ES ESR-4576 and made under a quality program ICC-ES inspects.</li>
<li><b>Repeatable.</b> Every building comes from the same digital file. The tenth matches the first.</li>
<li><b>One source.</b> Framing members, wall, floor and roof panels and trusses from one factory, engineered by us or built to your engineer's drawings.</li>
<li><b>Known schedule.</b> Tell us early and we plan line time for your program.</li>
<li><b>Cost, confirmed.</b> Steel priced today and confirmed against your plans. ${ph('Price-hold and steel escalation terms to confirm with Eric.')}</li>
</ul></div></div>
<div class="cols2">
<div class="side">${label('8.2 · PROGRAM SUPPLY')}<h2>From the first building to the fiftieth.</h2></div>
<div class="main">
<ul class="ticks">
<li><b>Plans review.</b> We study the plans for panelization: where panels break, what ships, what builds on site.</li>
<li><b>Pilot.</b> One building, framed from our panels, timed and inspected.</li>
<li><b>Program schedule.</b> Line time reserved, delivery cadence set to your site.</li>
<li><b>Repeat.</b> The same file, the same panels, building after building.</li>
</ul>
<p class="fine">${ph('Program steps are a proposal; confirm with Eric and Ed before publishing.')}</p>
</div></div>
</div></section>

<section class="section white rule-top"><div class="wrap split">
<div class="text">${label('8.3 · THE COMPANY')}<h2>Owned and led by its seven co-founders.</h2>
<p>Mytikas Steel is a division of Mytikas Industries. We rebuilt a dormant industrial campus in Florence into a 120,000 sq ft factory, installed two Howick lines and trained our own crew to run them. The same floor builds Mytikas cabins, bathhouses and custom panelized buildings.</p>
<a class="arrow-link" href="/about/">About Mytikas Steel</a></div>
<div class="panel">${film({ src: 'dormant-to-production', poster: 'poster-dormant-to-production', title: 'From dormant to production', text: 'How a dormant plant in Florence became our factory.', length: '0:31' })}</div>
</div></section>

<section class="section"><div class="wrap">
<div class="cols2">
<div class="side">${label('8.4 · PROJECTS')}<h2>On the line, and on the boards.</h2></div>
<div class="main"><ul class="ticks">
<li><b>Mytikas cabins.</b> Every Mytikas park model cabin is framed in steel from these lines, on a permanently integrated custom steel chassis.</li>
<li><b>Ascent Church.</b> A church building designed around panelized light-gauge steel, now on the boards.</li>
<li>${ph('Case studies with scope, schedule and outcome, added as projects complete.')}</li>
</ul></div></div>
<div class="cols2">
<div class="side">${label('8.5 · DUE DILIGENCE')}<h2>The program packet.</h2></div>
<div class="main"><p>For lenders, owners and partners, on request: the ICC-ES report and listing, our quality manual summary, the factory inspection record, insurance certificates, line capacity and references.</p>
<p>${ph('What goes in the packet, and what needs an NDA: confirm with Eric.')}</p></div></div>
</div></section>
${ctaBand({ title: 'Talk to us about a program.', text: 'Bring the plans and the schedule. Factory visits are by appointment.', primary: ['/quote/', 'Start the conversation'], secondary: ['/the-line/', 'See the line'] })}
`;

// ---------- Film ----------
const filmPage = `
${pageHead({
  crumbs: [['', 'Film']],
  sheet: 'SHEET 09 · FILM',
  title: 'Every frame is true.',
  lede: 'Two kinds of film from one factory: reveal films that play like a watch or racing film until the last seconds, and the Sheet series, real steel explained by the people who make it.',
})}
<section class="section white rule-top"><div class="wrap split">
<div class="text">${label('9.0 · THE SIGN-OFF')}<h2>Every film ends the same way.</h2>
<p>Black. The orange line draws across and measures the mark. Then the name. Five seconds, in every film we make, so the signature is the one thing that never changes.</p>
<ul class="ticks">
<li><b>Reveal films</b> show no mark and no name until this card.</li>
<li><b>The Sheet series</b> carries the white mark small in the corner, the sheet number top left.</li>
<li><b>The mark is never recolored or animated</b>; only the line, the type and the light around it move.</li>
</ul>
</div>
<div class="panel stack">
${film({ src: 'endcard', poster: 'poster-endcard', title: 'End card', text: 'The Mytikas Steel sign-off, 16:9. Silent.', length: '0:05', status: 'V1' })}
<figure class="figure">${img('frame-sheet-series', 'A Sheet-series frame: the forming rolls with a sheet label top left, a caption bottom left and the white Mytikas mark small in the bottom right corner', { sizes: '(max-width: 900px) 100vw, 55vw' })}<figcaption>SHEET SERIES · MARK AS CORNER BUG</figcaption></figure>
</div>
</div></section>
<section class="section"><div class="wrap">
${sheetHead({ sheet: '9.1 · REVEAL FILMS', title: 'You find out whose it is at the end.', lede: 'Each one opens in another world’s language and turns, in its last seconds, into steel on our line. Every shot is real.' })}
<div class="films">
${concept({ code: 'R-01', title: 'Tolerance', opens: 'A watch film: a loupe, polished wheels turning in time, a tick.', turn: 'The wheels are the Howick tooling rolls. The tick is the punch. A joist slides out.', still: 'howick-rollers' })}
${concept({ code: 'R-02', title: 'Ribbon', opens: 'A fragrance film: a silver ribbon unspooling through light, in slow motion.', turn: 'It is galvanized coil feeding the line. It becomes a punched joist, then a frame against the sky.', still: 'steel-coils' })}
${concept({ code: 'R-03', title: 'Pit Stop', opens: 'A pit stop: start lights, air guns, a crew in position, a timer.', turn: 'Wide shot: the panel crew. The timer stops on the real time to build a wall panel.', still: 'crew-panels' })}
${concept({ code: 'R-04', title: 'Unveil', opens: 'A hypercar reveal: a covered shape in a dark studio, the cover sliding off.', turn: 'It is the FRAMA line. Up to 2,460 ft an hour.', still: 'howick-lines' })}
${concept({ code: 'R-05', title: 'Sheet', opens: 'A pen on vellum. An orange dimension line drawn across the page.', turn: 'The drawing lifts into a frame, then into a real framed deck. Plan to takeoff.', still: 'floor-panel' })}
</div>
</div></section>

<section class="section white rule-top"><div class="wrap">
${sheetHead({ sheet: '9.2 · THE SHEET SERIES', title: 'Real steel, explained.', lede: '60 to 90 seconds each, on the factory floor, numbered like drawing sheets.' })}
<div class="table-scroll"><table class="spec">
<thead><tr><th style="width:80px">NO.</th><th>TITLE</th><th style="width:120px">STATUS</th></tr></thead>
<tbody>
<tr><td class="mono">S-01</td><td>How to read 600S162-54</td><td class="type">PLANNED</td></tr>
<tr><td class="mono">S-02</td><td>L/360 or L/480: the coffee-cup test</td><td class="type">PLANNED</td></tr>
<tr><td class="mono">S-03</td><td>Blocking versus cross bridging</td><td class="type">PLANNED</td></tr>
<tr><td class="mono">S-04</td><td>Why the snow load changes the joist</td><td class="type">PLANNED</td></tr>
<tr><td class="mono">S-05</td><td>Coil to component in one pass</td><td class="type">PLANNED</td></tr>
<tr><td class="mono">S-06</td><td>Point loads: the hot tub question</td><td class="type">PLANNED</td></tr>
</tbody></table></div>
</div></section>

<section class="section"><div class="wrap">
${sheetHead({ sheet: '9.3 · FROM THE FACTORY', title: 'Films we have now.', lede: 'Current cuts, made for Mytikas Industries. Each will be re-cut to the Mytikas Steel rules: steel first, mono supers, the orange line, our end card.' })}
<div class="films">
${film({ src: 'howick-advantage', poster: 'poster-howick-advantage', title: 'The Howick advantage', text: 'Framing roll-formed to within half a millimeter.', length: '0:39' })}
${film({ src: 'coil-to-component', poster: 'poster-coil-to-component', title: 'From coil to component', text: 'Steel coil in, finished framing out.', length: '0:23' })}
${film({ src: 'the-frame', poster: 'poster-the-frame', title: 'The frame', text: 'Why steel-framed walls stay straight, flat and true.', length: '0:35' })}
${film({ src: 'inside-the-factory', poster: 'poster-inside-the-factory', title: 'Inside the factory', text: 'Quality control at every station of the production floor.', length: '0:41' })}
${film({ src: 'dormant-to-production', poster: 'poster-dormant-to-production', title: 'From dormant to production', text: 'How a dormant plant in Florence became our factory.', length: '0:31' })}
</div>
</div></section>
${ctaBand({ title: 'See it in person.', text: 'Factory visits are by appointment.', primary: ['/quote/', 'Book a visit'], secondary: ['/the-line/', 'The Line'] })}
`;

// ---------- About ----------
const about = `
${pageHead({
  crumbs: [['', 'About']],
  sheet: 'SHEET 10 · ABOUT',
  title: 'A Mytikas Industries company.',
  lede: 'Mytikas Steel is the light-gauge steel division of Mytikas Industries. We roll-form framing, trusses and panels in our factory in Florence, Colorado, for the people who build.',
  figure: img('dormant-plant', 'The Mytikas campus in Florence, Colorado, with the mountains behind', { eager: true, sizes: '(max-width: 900px) 100vw, 45vw' }),
})}
<section class="section"><div class="wrap">
<div class="cols2">
<div class="side">${label('10.1 · FLORENCE, COLORADO')}<h2>From a dormant plant to a steel line.</h2></div>
<div class="main"><p>The campus beside the Arkansas River had sat largely dormant. We replaced the roofs, the power and the fire suppression, rebuilt the production floor and installed two Howick lines. Then we trained a crew to run it, because we wanted to own every step and inspect what leaves.</p>
<p>Today it is a 120,000 sq ft factory. Coil comes in one end; framing, panels, trusses and finished Mytikas cabins leave the other.</p></div>
</div>
<div class="cols2">
<div class="side">${label('10.2 · THE NAME')}<h2>Exceptionally well.</h2></div>
<div class="main"><p>Mytikas is the highest summit of Mount Olympus. Our standard is simple: whatever we choose to do, we do exceptionally well.</p>
<p>Mytikas Industries is owned and led by its seven co-founders. <a href="https://www.mytikasindustries.com/about">Meet the founders</a></p></div>
</div>
<div class="cols2">
<div class="side">${label('10.3 · CERTIFICATION')}<h2>On the record.</h2></div>
<div class="main"><p>Our cold-formed steel studs, tracks and joists are ICC-ES Certified under Evaluation Report ESR-4576 and made under a quality program inspected by ICC-ES. <a href="/library/icc-es-esr-4576/">What ESR-4576 covers</a></p></div>
</div>
</div></section>
<section class="section white rule-top"><div class="wrap split">
<div class="text">${label('10.4 · VISIT')}<h2>Come see the line.</h2>
<p>${SITE.address.join(', ')}<br><a href="tel:${SITE.tel}">${SITE.phone}</a> · <a href="mailto:${SITE.email}">${SITE.email}</a></p>
<p>Factory visits are by appointment. <a href="https://www.mytikasindustries.com/careers">Careers at Mytikas</a></p></div>
<div class="panel">${film({ src: 'dormant-to-production', poster: 'poster-dormant-to-production', title: 'From dormant to production', text: 'How a dormant plant in Florence became our factory.', length: '0:31' })}</div>
</div></section>
${ctaBand({ mark: true })}
`;

// ---------- Quote ----------
const quote = `
${pageHead({
  crumbs: [['', 'Request a quote']],
  sheet: 'SHEET 11 · QUOTE',
  title: 'Request a quote.',
  lede: 'Tell us what you need: standard profiles, or a project built to your plans. We come back with profile, gauge, price and schedule.',
})}
<section class="section"><div class="wrap">
<div class="cards">
<a class="card" href="/tools/joist-span-finder/"><span class="inner">${label('ROUTE 1 · LIVE')}<h3>Size it, then send it.</h3><p>Decks, floors and ceilings. The span finder sends your joist, takeoff and budget straight to our team.</p></span><span class="foot"><span>T-01</span><span class="status live">OPEN THE TOOL</span></span></a>
<a class="card" href="/tools/joist-span-finder/#quote"><span class="inner">${label('ROUTE 2 · LIVE')}<h3>Send us the plans.</h3><p>Upload drawings and we do the takeoff. PDFs and images, with a note on what you need.</p></span><span class="foot"><span>PLANS</span><span class="status live">UPLOAD PLANS</span></span></a>
<a class="card" href="tel:${SITE.tel}"><span class="inner">${label('ROUTE 3')}<h3>Call or email.</h3><p>${SITE.phone} · ${SITE.email}. A member of our team gets back to you.</p></span><span class="foot"><span>DIRECT</span><span class="status">CALL</span></span></a>
</div>
</div></section>
<section class="section white rule-top"><div class="wrap split" style="align-items:flex-start">
<div class="text">${label('11.1 · WHAT TO SEND')}<h2>The more we know, the closer the first price.</h2>
<ul class="ticks">
<li>Location, intended use and approximate quantities.</li>
<li>Drawings, specified member profiles and design loads.</li>
<li>Framed, sheathed, insulated or finished panel scope.</li>
<li>Target schedule, site access and unloading responsibilities.</li>
</ul></div>
<div class="panel">
<form class="form" onsubmit="return false" aria-describedby="form-stub">
${label('11.2 · PROJECT FORM · STUB')}
<label>What do you need?<select><option>Standard profiles</option><option>Framing to my plans</option><option>Wall, floor or roof panels</option><option>Roof trusses</option><option>Deck framing</option><option>Custom components</option><option>Not sure yet</option></select></label>
<div class="row2"><label>Name<input type="text" autocomplete="name"></label><label>Company<input type="text" autocomplete="organization"></label></div>
<div class="row2"><label>Role<select><option>Builder or maker</option><option>GC or superintendent</option><option>Developer or owner</option><option>Engineer or architect</option><option>Owner-builder</option><option>Steel yard or supplier</option></select></label><label>Project location<input type="text"></label></div>
<div class="row2"><label>Phone<input type="tel" autocomplete="tel"></label><label>Email<input type="email" autocomplete="email"></label></div>
<label>Scope and target schedule<textarea></textarea></label>
<button class="btn" type="button" disabled aria-disabled="true">Send request</button>
<p class="fine" id="form-stub">Stub: this form connects to the CRM after the client intake form is frozen. Until then, use the span finder, upload plans there, or call.</p>
</form>
</div>
</div></section>
`;

// ---------- Privacy ----------
const privacy = `
${pageHead({ crumbs: [['', 'Privacy']], sheet: 'SHEET 12 · PRIVACY', title: 'Your privacy.', lede: 'Mytikas Steel is a division of Mytikas Industries and follows its privacy policy.' })}
<section class="section"><div class="wrap"><div class="cols2">
<div class="side">${label('IN SHORT')}<h2>What we do with your details.</h2></div>
<div class="main"><ul class="ticks">
<li>We use what you send us to answer your request, and nothing else.</li>
<li>We never sell your information.</li>
<li>We contact you only when you ask us to.</li>
</ul>
<p>This site uses no analytics, advertising cookies or session recording. If that changes, this page will say so first and give you a way to decline. ${ph('Decide before launch: add Microsoft Clarity as on mytikasindustries.com, or stay without.')}</p>
<p><a href="https://www.mytikasindustries.com/privacy">Read the full Mytikas Industries privacy policy</a></p></div>
</div></div></section>
`;

// ---------- 404 ----------
const missing = `
<header class="page-head gridbg"><div class="wrap"><div class="text">${label('SHEET 404')}<h1>This sheet is missing from the set.</h1><p class="lede">The page you asked for is not here. Try the drawing set instead.</p>
<div class="row-gap"><a class="btn" href="/">Home</a><a class="btn ghost" href="/tools/joist-span-finder/">Joist span finder</a><a class="btn ghost" href="/library/">Library</a></div></div></div></header>
`;

// ---- Price list: the span finder's own pricing (current matrix, current web markup) ----
const PRICED = [...new Set(SPAN_TABLES.flatMap((t) => Object.keys(t.rows)))]
  .map((k) => { const [, w, m] = k.match(/^(\d+)S200-(\d+)/); return { web: Number(w) / 100, mil: Number(m) }; });
const WEBS = [...new Set(PRICED.map((r) => r.web))].sort((a, b) => a - b);
const MILS = [...new Set(PRICED.map((r) => r.mil))].sort((a, b) => a - b);
const GA = { 43: 18, 54: 16, 68: 14, 97: 12 };
const usd = (n) => `$${n.toFixed(2)}`;
const priceTable = `<div class="table-scroll"><table class="spec prices">
<thead><tr><th>WEB</th><th class="pn">JOIST · TRACK</th>${MILS.map((m) => `<th class="num">${m} MIL<br>${GA[m]} GA</th>`).join('')}</tr></thead>
<tbody>${WEBS.map((w) => `<tr><td class="mono">${w}"</td><td class="type pn">MS-${w * 100}S200 · MS-${w * 100}T200</td>${MILS.map((m) => {
  const has = PRICED.some((r) => r.web === w && r.mil === m);
  return `<td class="num">${has ? usd(joistPerFt({ web: w, mil: m }).price) : '<span class="muted">·</span>'}</td>`;
}).join('')}</tr>`).join('')}
</tbody></table></div>`;

const priceListPage = `
${pageHead({
  crumbs: [['/builders/', 'Builders and GCs'], ['', 'Price list']],
  sheet: '7.4C · PRICE LIST',
  title: 'Price list.',
  lede: 'Steel only, per lineal foot, cut to length and punched. Dated, so you always know what you are looking at.',
})}
<section class="section white rule-top"><div class="wrap">
${sheetHead({ sheet: 'JOISTS AND TRACK · 2 IN FLANGE', title: 'Priced by the foot.', lede: 'Part number = MS- plus the name and thickness: a 10 in, 68 mil joist is MS-1000S200-68, its track MS-1000T200-68. Track is priced the same per foot as the joist it fits.' })}
${priceTable}
<p class="table-note">Web stiffeners (MS-${STIFFENER.member}): ${usd(stiffenerPerFt().price)} per foot. Prices as of December 3, 2026, in US dollars per lineal foot, from our current steel pricing matrix.</p>
<p class="fine">Not included: delivery, panelizing, hardware or tax. Wall studs and track (S162) are priced on your plans. ${ph('Price-hold and steel escalation terms to confirm with Eric.')}</p>
</div></section>
<section class="section"><div class="wrap">
<div class="cols2">
<div class="side">${label('SIZE IT FIRST')}<h2>Not sure which joist?</h2></div>
<div class="main"><p>The Joist Span Finder picks the lightest joist for your span and load, counts the pieces and prices the steel from this same list.</p><div class="mt-24"><a class="btn" href="/tools/joist-span-finder/">Open the Joist Span Finder</a></div></div>
</div>
</div></section>
${ctaBand()}
`;

export default [
  { path: '/tools/', nav: 'tools', sheet: '01 · TOOLS', title: 'Tools', description: 'Free light-gauge steel tools for builders, GCs and engineers: the Joist Span Finder and more in development.', body: tools },
  { path: '/the-line/', nav: 'line', sheet: '04 · THE LINE', title: 'The Line', description: 'Two Howick FRAMA roll-forming lines in Florence, Colorado: every member cut, punched, dimpled and labeled in one pass, to within half a millimeter.', body: line, image: 'howick-rollers' },
  { path: '/builders/', nav: 'builders', sheet: '07 · BUILDERS', title: 'Builders and GCs', description: 'Steel framing for builders, makers, GCs and superintendents: labeled members in build order, holes already punched, panels ready to erect.', body: builders, image: 'crew-panels' },
  { path: '/builders/price-list/', nav: 'builders', sheet: '07.4C · PRICE LIST', title: 'Price list', description: 'Mytikas Steel price list: light-gauge steel joists and track per lineal foot, steel only, cut and punched, by part number.', body: priceListPage },
  { path: '/developers/', nav: 'developers', sheet: '08 · DEVELOPERS', title: 'Developers and executives', description: 'Repeatable steel wall, floor and roof panels on a factory schedule, from a 120,000 sq ft ICC-ES-inspected factory in Florence, Colorado.', body: developers, image: 'factory-aerial' },
  { path: '/film/', nav: 'film', sheet: '09 · FILM', title: 'Film', description: 'Films from the Mytikas Steel factory in Florence, Colorado.', body: filmPage, image: 'poster-howick-advantage' },
  { path: '/about/', nav: 'about', sheet: '10 · ABOUT', title: 'About', description: 'Mytikas Steel is the light-gauge steel division of Mytikas Industries, roll-forming framing, trusses and panels in Florence, Colorado.', body: about, image: 'dormant-plant' },
  { path: '/quote/', nav: 'quote', sheet: '11 · QUOTE', title: 'Request a quote', description: 'Request a quote for light-gauge steel framing, panels or trusses: standard profiles or built to your plans.', body: quote },
  { path: '/privacy/', nav: '', sheet: '12 · PRIVACY', title: 'Privacy', description: 'How Mytikas Steel handles the details you send us.', body: privacy },
  { path: '/404.html', nav: '', sheet: '404', title: 'Page not found', description: 'This page is not here.', body: missing, file: '404.html' },
];
