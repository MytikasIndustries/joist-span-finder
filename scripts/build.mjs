// Builds mytikassteel.com into dist/:
//   dist/index.html and every site page          from site/pages/*.mjs
//   dist/tools/joist-span-finder/index.html       the span finder inside the site
//   dist/preview.html                              the span finder as a fragment for the
//                                                  private preview link (share links,
//                                                  printing and quote requests are off there)
//   dist/assets/                                   styles, script, images and video
//   dist/sitemap.xml, dist/robots.txt, dist/_headers
// The span finder is one self-contained page: styles, data and script inline.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render, header, footer, head, FONTS, SITE } from '../site/layout.mjs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const out = (p, text) => {
  const file = fileURLToPath(new URL(`dist/${p}`, root));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
};

rmSync(new URL('dist/', root), { recursive: true, force: true });

// ---- The span finder ----
// Join the ES modules into one script: drop imports, keep the code.
const stripModule = (src) =>
  src.replace(/^import[\s\S]*?from\s+['"][^'"]+['"];\s*$/gm, '').replace(/^export\s+/gm, '');
// project-ui.js only defines functions; app.js runs last and starts the page.
const script = ['src/data.js', 'src/logic.js', 'src/project.js', 'src/quote.js', 'src/project-ui.js', 'src/app.js']
  .map((p) => stripModule(read(p)))
  .join('\n');
const run = (live) => `${live ? '' : '<script>window.SPAN_FINDER_PREVIEW = true;</script>\n'}<script>
(() => {
'use strict';
${script}
})();
</script>`;

const toolTitle = 'Joist span finder';
const toolDescription =
  'Plan the Mytikas Steel joists for a deck, floor or ceiling: layout, options and a takeoff, or look up one span.';
const toolBody = read('src/body.html');

// Inside the site: site header and title-block footer, Mytikas Steel skin.
const siteToolBody = toolBody
  .replace('<p class="eyebrow">Mytikas Steel</p>', '<p class="eyebrow">Tools · T-01 · Live</p>')
  .replace(/<footer>[\s\S]*?<\/footer>/, footer('01 · T-01', 'site-wrap'));
out(
  'tools/joist-span-finder/index.html',
  `<!doctype html>
<html lang="en" data-theme="light">
<head>
${head({ title: toolTitle, description: toolDescription, path: '/tools/joist-span-finder/' })
  .replace('<link rel="stylesheet" href="/assets/site.css">', '')}
<style>
${read('src/styles.css')}
</style>
<link rel="stylesheet" href="/assets/tool-skin.css">
</head>
<body>
${header('tools', 'site-wrap')}
${siteToolBody}
${run(true)}
<script src="/assets/site.js" defer></script>
</body>
</html>
`,
);

// The private preview fragment stays as it was: the tool on its own.
out(
  'preview.html',
  `<title>Mytikas ${toolTitle}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="${toolDescription}">
${FONTS}
<style>
${read('src/styles.css')}
</style>
${toolBody}
${run(false)}
`,
);

// ---- Site pages ----
const modules = ['home', 'products', 'library', 'company'];
const pages = [];
for (const m of modules) pages.push(...(await import(`../site/pages/${m}.mjs`)).default);
const seen = new Set();
for (const p of pages) {
  if (seen.has(p.path)) throw new Error(`Two pages at ${p.path}`);
  seen.add(p.path);
  const file = p.file ?? `${p.path.replace(/^\//, '')}index.html`;
  out(file, render(p));
}

// ---- Assets ----
cpSync(new URL('site/assets/', root), new URL('dist/assets/', root), {
  recursive: true,
  filter: (src) => !src.endsWith('manifest.json'),
});

// ---- Search engines ----
const urls = [...pages.filter((p) => !p.file).map((p) => p.path), '/tools/joist-span-finder/'];
out(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${SITE.origin}${u}</loc></url>`).join('\n')}
</urlset>
`,
);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.origin}/sitemap.xml\n`);
out(
  '_headers',
  `/assets/*
  Cache-Control: public, max-age=86400
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
`,
);

console.log(`Built ${pages.length} site pages, the span finder and dist/preview.html`);
