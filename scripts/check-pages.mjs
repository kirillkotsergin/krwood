/**
 * Final check of the built site — block 7 of the owner's brief (11.12.2026).
 * For every indexable page in dist/:
 *
 *   - a <title>, a meta description and exactly one H1, none repeated on any
 *     other page; a canonical URL ending in a slash;
 *   - hreflang alternates for all five languages plus x-default (Estonian),
 *     and every alternate links back (mutual);
 *   - exactly one JSON-LD script, valid JSON, one @context and a @graph with
 *     the business (Store + WholesaleStore), WebSite and WebPage; home pages
 *     add FAQPage, product pages add BreadcrumbList, Product with a
 *     UnitPriceSpecification (valueAddedTaxIncluded: true) and FAQPage;
 *   - the visible FAQ word for word equal to the FAQPage node;
 *   - on product pages: breadcrumbs, a spec <table> and the fuel comparison
 *     <table> linking all four product pages; on home pages the comparison too;
 *   - no unfilled {placeholder} in the visible text or the JSON-LD.
 *
 * And that dist/ has llms.txt, llms-full.txt (with et, ru and en sections),
 * sitemap-index.xml and sitemap-0.xml listing every page.
 *
 *   npm run build && npm run check:pages
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const BASE = (process.argv[2] ?? 'dist').replace(/[\\/]+$/, '');
const SITE = 'https://krwood.ee';
const LANGS = ['et', 'ru', 'en', 'pl', 'it'];
const X_DEFAULT = 'et';

const problems = [];
const fail = (page, message) => problems.push(`${page}: ${message}`);

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );

const decode = (text) =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');

const strip = (html) => decode(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
const visible = (html) =>
  html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
const attr = (tag, name) => decode(tag.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? '');

/** The page's URL from its file path: dist/ru/index.html -> https://krwood.ee/ru/ */
const urlOf = (file) => `${SITE}/${relative(BASE, file).replace(/\\/g, '/').replace(/index\.html$/, '')}`;

const pages = walk(BASE)
  .filter((file) => file.endsWith('.html'))
  .map((file) => ({ file, url: urlOf(file), html: readFileSync(file, 'utf8') }))
  .filter((page) => !/<meta name="robots" content="noindex/.test(page.html));

const PRODUCT_SLUGS = /(6-mm|8-mm|lign|turba|peat|torf|torba)/;
const isHome = (url) => /^https:\/\/krwood\.ee\/((ru|en|pl|it)\/)?$/.test(url);
const isProduct = (url) => PRODUCT_SLUGS.test(url);

const seen = { title: new Map(), description: new Map(), h1: new Map() };
const alternatesOf = new Map();

for (const page of pages) {
  const { url, html } = page;
  const name = url.replace(SITE, '') || '/';
  const vis = visible(html);

  // --- Title, description, H1 -------------------------------------------
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '').trim();
  const description = attr(html.match(/<meta name="description"[^>]*>/)?.[0] ?? '', 'content');
  const h1s = [...vis.matchAll(/<h1[\s\S]*?<\/h1>/g)].map((m) => strip(m[0]));

  if (title === '') fail(name, 'no <title>');
  if (description === '') fail(name, 'no meta description');
  if (h1s.length !== 1) fail(name, `${h1s.length} H1 elements, expected 1`);

  for (const [kind, value] of [['title', title], ['description', description], ['h1', h1s[0] ?? '']]) {
    if (value === '') continue;
    if (seen[kind].has(value)) fail(name, `${kind} repeats ${seen[kind].get(value)}: ${JSON.stringify(value)}`);
    else seen[kind].set(value, name);
  }

  // --- Canonical and hreflang ---------------------------------------------
  const canonical = attr(html.match(/<link rel="canonical"[^>]*>/)?.[0] ?? '', 'href');
  if (canonical !== url) fail(name, `canonical ${JSON.stringify(canonical)}, expected ${url}`);
  if (!canonical.endsWith('/')) fail(name, 'canonical without a trailing slash');

  const alternates = Object.fromEntries(
    [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]),
  );
  for (const lang of [...LANGS, 'x-default']) {
    if (!alternates[lang]) fail(name, `no hreflang ${lang}`);
    else if (!alternates[lang].endsWith('/')) fail(name, `hreflang ${lang} without a trailing slash`);
  }
  if (alternates['x-default'] !== alternates[X_DEFAULT]) fail(name, `x-default is not the ${X_DEFAULT} page`);
  alternatesOf.set(url, alternates);

  // --- JSON-LD ------------------------------------------------------------
  const scripts = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)];
  if (scripts.length !== 1) fail(name, `${scripts.length} JSON-LD scripts, expected 1`);
  let graph = [];
  try {
    const data = JSON.parse(scripts[0]?.[1] ?? '{}');
    if (data['@context'] !== 'https://schema.org') fail(name, 'JSON-LD has no schema.org @context');
    graph = Array.isArray(data['@graph']) ? data['@graph'] : [];
    if (graph.length === 0) fail(name, 'JSON-LD has no @graph');
  } catch (error) {
    fail(name, `JSON-LD is not valid JSON: ${error.message}`);
  }

  const types = (node) => [node['@type']].flat();
  const nodes = (type) => graph.filter((node) => types(node).includes(type));
  const business = graph.find((node) => types(node).includes('Store') && types(node).includes('WholesaleStore'));
  if (!business || business['@id'] !== `${SITE}/#organization`) fail(name, 'no Store/WholesaleStore node #organization');
  if (nodes('WebSite').length !== 1) fail(name, 'no WebSite node');
  if (nodes('WebPage').length !== 1 || nodes('WebPage')[0].url !== url) fail(name, 'no WebPage node for this URL');

  const jsonText = scripts[0]?.[1] ?? '';
  const leftover = [...`${strip(vis)} ${jsonText}`.matchAll(/\{[a-zA-Z]\w*\}/g)].map((m) => m[0]);
  if (leftover.length > 0) fail(name, `unfilled placeholders: ${[...new Set(leftover)].join(', ')}`);

  // --- FAQ: the visible text is the FAQPage, word for word --------------------
  const faqNodes = nodes('FAQPage');
  const visibleFaq = [...vis.matchAll(/<details[\s\S]*?<h3[^>]*>([\s\S]*?)<\/h3>[\s\S]*?<\/summary>\s*<p[^>]*>([\s\S]*?)<\/p>/g)].map(
    (m) => [strip(m[1]), strip(m[2])],
  );
  if (isHome(url) || isProduct(url)) {
    if (faqNodes.length !== 1) fail(name, `${faqNodes.length} FAQPage nodes, expected 1`);
    const marked = (faqNodes[0]?.mainEntity ?? []).map((q) => [
      q.name.replace(/\s+/g, ' ').trim(),
      q.acceptedAnswer.text.replace(/\s+/g, ' ').trim(),
    ]);
    if (marked.length < 4) fail(name, `FAQ has ${marked.length} questions, expected at least 4`);
    if (JSON.stringify(marked) !== JSON.stringify(visibleFaq)) {
      fail(name, `visible FAQ (${visibleFaq.length}) differs from FAQPage (${marked.length})`);
    }
  }

  // --- Product pages ------------------------------------------------------
  const tables = [...vis.matchAll(/<table[\s\S]*?<\/table>/g)].map((m) => m[0]);
  const fuelTable = tables.find((table) => (table.match(/<a /g) ?? []).length === 4);

  if (isProduct(url)) {
    const products = nodes('Product');
    if (products.length !== 1) fail(name, `${products.length} Product nodes, expected 1`);
    const spec = products[0]?.offers?.priceSpecification;
    if (spec?.['@type'] !== 'UnitPriceSpecification' || spec.valueAddedTaxIncluded !== true) {
      fail(name, 'Product offer has no UnitPriceSpecification with valueAddedTaxIncluded: true');
    }
    const crumbs = nodes('BreadcrumbList')[0]?.itemListElement ?? [];
    if (crumbs.length !== 2 || crumbs[1].item !== url) fail(name, 'BreadcrumbList is not home → this page');
    if (!/<nav aria-label="Breadcrumb"/.test(vis)) fail(name, 'no visible breadcrumbs');
    if (tables.length < 2) fail(name, `${tables.length} tables, expected a spec table and the comparison`);
    if (!fuelTable) fail(name, 'no fuel comparison table linking the four products');
    if (!/id="order"/.test(vis)) fail(name, 'no order form (#order)');
  }
  if (isHome(url) && !fuelTable) fail(name, 'no fuel comparison table on the home page');
}

// --- Mutual hreflang ------------------------------------------------------
for (const [url, alternates] of alternatesOf) {
  for (const lang of LANGS) {
    const target = alternates[lang];
    const back = alternatesOf.get(target);
    if (!back) fail(url, `hreflang ${lang} -> ${target} is not a built page`);
    else if (!Object.values(back).includes(url)) fail(url, `${target} does not link back`);
  }
}

// --- Files for crawlers -----------------------------------------------------
for (const file of ['llms.txt', 'llms-full.txt', 'sitemap-index.xml', 'sitemap-0.xml', 'robots.txt']) {
  if (!existsSync(join(BASE, file))) fail(file, 'missing');
}
if (existsSync(join(BASE, 'llms-full.txt'))) {
  const llms = readFileSync(join(BASE, 'llms-full.txt'), 'utf8');
  for (const lang of ['et', 'ru', 'en']) {
    if (!llms.includes(`(${lang})`)) fail('llms-full.txt', `no ${lang} section`);
  }
  if (/\{[a-zA-Z]\w*\}/.test(llms)) fail('llms-full.txt', 'unfilled placeholders');
}
if (existsSync(join(BASE, 'sitemap-0.xml'))) {
  const sitemap = readFileSync(join(BASE, 'sitemap-0.xml'), 'utf8');
  for (const page of pages) if (!sitemap.includes(`<loc>${page.url}</loc>`)) fail(page.url, 'not in sitemap-0.xml');
}

console.log(`Checked ${pages.length} indexable pages.`);
if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):`);
  problems.forEach((problem) => console.error(`  - ${problem}`));
  process.exit(1);
}
console.log('Titles, descriptions and H1s unique; canonicals and hreflang mutual; one @graph per page; FAQ = FAQPage; tables and llms files in place.');
