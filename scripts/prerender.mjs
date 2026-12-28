// Build-time prerender: writes dist/<route>/index.html with full static
// content inside #root so crawlers/no-JS visitors see the real page.
// React replaces #root content on mount (createRoot), so no duplication.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { render } from '../dist-server/entry-server.js';

const dist = 'dist';
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]));
const origin = urls[0].origin;

const DATA_FILES = ["src/data/postsPart1.ts", "src/data/postsPart2.ts"];
const TITLE_MODE = "meta";
const TITLE_SUFFIX = "";
const DESC_FIELD = "metaDescription";
const EXTRA_DATA_FILE = null;

function field(block, name) {
  const m = block.match(new RegExp(name + ":\\s*\\n?\\s*'((?:[^'\\\\]|\\\\.)*)'"));
  return m ? m[1].replace(/\\'/g, "'").replace(/\\\\/g, '\\') : null;
}
// Article meta from data files: slug objects, fields sit right after slug.
const articles = {};
for (const file of DATA_FILES) {
  const src = readFileSync(file, 'utf8');
  const slugRe = /slug:\s*'([^']+)'/g;
  let m;
  while ((m = slugRe.exec(src))) {
    const block = src.slice(m.index, m.index + 1600);
    const title = field(block, 'title');
    const metaTitle = field(block, 'metaTitle');
    const description = field(block, DESC_FIELD);
    if (!title || !description) continue;
    let fullTitle;
    if (TITLE_MODE === 'meta') fullTitle = metaTitle || title;
    else if (TITLE_MODE === 'suffix-pipe-meta') fullTitle = `${metaTitle || title} | ${TITLE_SUFFIX}`;
    else fullTitle = `${title} — ${TITLE_SUFFIX}`;
    articles[m[1]] = { title: fullTitle, description };
  }
}
// Extra route meta (e.g. range landing pages keyed by path)
const routeMeta = {};
if (EXTRA_DATA_FILE) {
  const src = readFileSync(EXTRA_DATA_FILE, 'utf8');
  const pathRe = /path:\s*'([^']+)'/g;
  let m;
  while ((m = pathRe.exec(src))) {
    const block = src.slice(m.index, m.index + 1600);
    const t = field(block, 'metaTitle');
    const d = field(block, 'metaDescription');
    if (t && d && !m[1].startsWith('/blog/')) routeMeta[m[1]] = [t, d];
  }
}
const staticMeta = {
  "/blog": [
    "Ring Sizing Guides & Conversion Articles | Ring Size Converter",
    "Ten in-depth ring sizing guides covering US, UK, EU, and JP conversions, inches and millimeters, printable sizer accuracy, wide bands, and surprise sizing."
  ],
  "/about": [
    "About & Conversion Methodology | Ring Size Converter",
    "Learn how Ring Size Converter translates millimeters and inches into US, UK, EU (ISO 8653), and JP ring sizes accurately inside your browser."
  ],
  "/privacy": [
    "Privacy Policy | Ring Size Converter",
    "Client-side privacy policy explaining local ring size calculation, localStorage cookie preferences, and future advertising disclosure."
  ],
  "/contact": [
    "Contact | Ring Size Converter",
    "Contact Ring Size Converter for sizing questions, conversion feedback, or printable sizer suggestions."
  ]
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let count = 0;
for (const u of urls) {
  const path = u.pathname === '/' ? '/' : u.pathname.replace(/\/$/, '');
  let html = template;
  const slug = path.startsWith('/blog/') ? path.slice(6) : null;
  const meta = slug && articles[slug]
    ? [articles[slug].title, articles[slug].description]
    : (staticMeta[path] || routeMeta[path]);
  if (path !== '/' && !meta) throw new Error('no meta for route ' + path);
  if (meta) {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta[0])}</title>`);
    html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta[1])}$2`);
    html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${esc(meta[0])}$2`);
    html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(meta[1])}$2`);
    html = html.replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${esc(meta[0])}$2`);
    html = html.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(meta[1])}$2`);
  }
  const canonical = origin + (path === '/' ? '/' : path);
  if (/<link rel="canonical"/.test(html)) html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`);
  else html = html.replace('</head>', `<link rel="canonical" href="${canonical}" /></head>`);
  html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${canonical}$2`);
  const appHtml = render(path);
  if (!/<div id="root"><\/div>/.test(html)) throw new Error('root div not found in template');
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  const outFile = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html');
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, html);
  count++;
  console.log('prerendered', path, appHtml.length, 'chars');
}
console.log(`prerender done: ${count} routes`);
