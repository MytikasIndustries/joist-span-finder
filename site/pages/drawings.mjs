// Line drawings in the engineering-sheet style, used where we have no photo yet.
// Ink strokes on white, one orange measurement mark.
const INK = '#1c1f22';
const OR = '#ff5b1f';
const MUTED = '#52575b';

// Deck framing plan: ledger, rim track, joists, a row of blocking, a span dimension.
export function deckPlan() {
  const x0 = 70, x1 = 530, y0 = 70, y1 = 300;
  const n = 12;
  const joists = Array.from({ length: n }, (_, i) => x0 + ((x1 - x0) * i) / (n - 1));
  const mid = (y0 + y1) / 2;
  return `<svg viewBox="0 0 600 400" role="img" aria-label="Plan drawing of a steel deck frame: ledger, rim track, joists and a row of solid blocking" style="background:#fff;width:100%;height:100%">
<g stroke="${INK}" fill="none">
<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" stroke-width="3"/>
<line x1="${x0}" y1="${y0 - 8}" x2="${x1}" y2="${y0 - 8}" stroke-width="6"/>
${joists.map((x) => `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke-width="1.5"/>`).join('')}
${joists.slice(0, -1).map((x, i) => `<line x1="${x + 3}" y1="${mid + (i % 2 ? 5 : -5)}" x2="${joists[i + 1] - 3}" y2="${mid + (i % 2 ? 5 : -5)}" stroke-width="2.5"/>`).join('')}
</g>
<g stroke="${OR}" stroke-width="2"><line x1="${x1 + 30}" y1="${y0}" x2="${x1 + 30}" y2="${y1}"/><line x1="${x1 + 22}" y1="${y0}" x2="${x1 + 38}" y2="${y0}"/><line x1="${x1 + 22}" y1="${y1}" x2="${x1 + 38}" y2="${y1}"/></g>
<g font-family="DM Mono, monospace" font-size="13" fill="${MUTED}" letter-spacing="1.5">
<text x="${x0}" y="${y0 - 22}">LEDGER</text>
<text x="${x0}" y="${y1 + 28}">RIM TRACK</text>
<text x="${x0 + 130}" y="${y1 + 28}">JOISTS AT 16" O.C.</text>
<text x="${x0 + 330}" y="${y1 + 28}">BLOCKING</text>
<text x="${x1 + 44}" y="${mid + 4}" fill="${INK}">14'-0"</text>
</g>
</svg>`;
}

// A C-section (S) profile with its web, flange and lip called out.
export function cSection({ size = 220 } = {}) {
  return `<svg viewBox="0 0 260 300" width="${size}" role="img" aria-label="Section drawing of a C-shaped steel joist: web, flanges and lips" style="background:#fff">
<polyline points="190,62 190,40 80,40 80,260 190,260 190,238" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="miter"/>
<g stroke="${OR}" stroke-width="1.5"><line x1="44" y1="40" x2="44" y2="260"/><line x1="36" y1="40" x2="52" y2="40"/><line x1="36" y1="260" x2="52" y2="260"/>
<line x1="80" y1="18" x2="190" y2="18"/><line x1="80" y1="10" x2="80" y2="26"/><line x1="190" y1="10" x2="190" y2="26"/></g>
<g font-family="DM Mono, monospace" font-size="12" fill="${MUTED}" letter-spacing="1.2">
<text x="16" y="154" transform="rotate(-90 16 154)" text-anchor="middle">WEB</text>
<text x="135" y="12" text-anchor="middle">FLANGE</text>
<text x="200" y="56">LIP</text><text x="200" y="250">LIP</text>
</g>
</svg>`;
}

// Hero measurement marks over the punched-joist photo (1600 x 844 frame, sliced to fit).
export function heroMarks() {
  return `<svg class="marks" viewBox="0 0 1600 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<line x1="0" y1="401" x2="1600" y2="437" stroke="${OR}" stroke-width="3"/>
<g stroke="${OR}" stroke-width="2"><line x1="160" y1="391" x2="160" y2="417"/><line x1="480" y1="398" x2="480" y2="424"/><line x1="1120" y1="412" x2="1120" y2="438"/><line x1="1440" y1="420" x2="1440" y2="446"/></g>
<ellipse cx="766" cy="560" rx="118" ry="94" fill="none" stroke="${OR}" stroke-width="3"/>
<polyline points="872,512 1010,470 1290,470" fill="none" stroke="${OR}" stroke-width="2"/>
<circle cx="872" cy="512" r="5" fill="${OR}"/>
<line x1="1290" y1="458" x2="1290" y2="482" stroke="${OR}" stroke-width="2"/>
</svg>`;
}

// Marks over the Howick rollers photo (2400 x 1236 frame).
export function rollerMarks() {
  return `<svg viewBox="0 0 2400 1236" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<line x1="420" y1="690" x2="2080" y2="690" stroke="${OR}" stroke-width="5"/>
<g stroke="${OR}" stroke-width="4"><line x1="420" y1="660" x2="420" y2="720"/><line x1="1250" y1="666" x2="1250" y2="714"/><line x1="2080" y1="660" x2="2080" y2="720"/></g>
<circle cx="900" cy="770" r="150" fill="none" stroke="${OR}" stroke-width="5"/>
<polyline points="1006,876 1120,990 1420,990" fill="none" stroke="${OR}" stroke-width="4"/>
</svg>`;
}

// Small joist icon used in the sizing readout.
export function joistIcon() {
  return `<svg width="140" height="170" viewBox="0 0 140 170" aria-hidden="true"><polyline points="104,34 104,18 40,18 40,152 104,152 104,136" fill="none" stroke="${INK}" stroke-width="5"/><line x1="16" y1="18" x2="16" y2="152" stroke="${OR}" stroke-width="1.5"/><line x1="10" y1="18" x2="22" y2="18" stroke="${OR}" stroke-width="1.5"/><line x1="10" y1="152" x2="22" y2="152" stroke="${OR}" stroke-width="1.5"/></svg>`;
}
