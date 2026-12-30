import { parseFrontmatter } from 'astro/markdown';
import { slug } from 'github-slugger';
import { tags } from './static-tags.mjs';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { SITE_URL } from '../site.config.mjs';

const mode = process.argv[2];
assert.ok(['held', 'combined', 'release'].includes(mode), 'Choose held, combined, or release.');

const dist = resolve('dist');
const site = new URL(SITE_URL);
const shareOrigin = mode === 'combined' && process.env.CF_PAGES_URL
  ? new URL(process.env.CF_PAGES_URL).origin
  : site.origin;

const essay = '/reading/you-can-always-come-home/';
const magnolia = '/blog/making-difficult-information-easier-to-use/';
const publishedNotes = new Map();
const routes = new Map([
  ['/', 'WebSite'],
  ['/about/', 'ProfilePage'],
  ['/blog/', 'CollectionPage'],
  ['/reading/', 'CollectionPage'],
]);
if (mode !== 'held') {
  // Derive the exact inventory from editorial sources, never from emitted HTML.
  for (const [collection, type] of [['blog', 'BlogPosting'], ['reading', 'Article']]) {
    const root = resolve('src/content', collection);
    for (const file of await readdir(root, { recursive: true })) {
      if (!/\.mdx?$/.test(file)) continue;
      const { frontmatter, content } = parseFrontmatter(await readFile(resolve(root, file), 'utf8'));
      if (frontmatter.status !== 'published') continue;
      if (collection === 'reading' && !content.trim()) continue; // hasReadingPage

      // Match Astro's glob loader, including explicit slugs and nested index files.
      const segments = file.replace(/\.mdx?$/, '').split(/[\\/]/);
      const id = frontmatter.slug || segments.map(part => slug(part)).join('/').replace(/\/index$/, '');
      const route = `/${collection}/${id}/`;
      assert.ok(!routes.has(route), 'Duplicate publication route: ' + route);
      routes.set(route, type);
      if (collection === 'blog') publishedNotes.set(route, frontmatter);
    }
  }
  assert.ok(routes.has(essay) && routes.has(magnolia), 'Both launch articles must remain published.');
}

const output = await readdir(dist, { recursive: true, withFileTypes: true });
const files = new Set(output.filter((entry) => entry.isFile()).map(({ name, parentPath }) => (
  resolve(parentPath, name).slice(dist.length + 1).replaceAll('\\', '/')
)));
const pageFile = (route) => route.slice(1) + 'index.html';
const expectedPages = ['404.html', ...Array.from(routes.keys(), pageFile)].sort();
assert.deepEqual([...files].filter((name) => name.endsWith('.html')).sort(), expectedPages, 'Unexpected page output.');
const read = (name) => readFile(resolve(dist, name), 'utf8');
const routePages = new Map(await Promise.all(Array.from(routes.keys(), async (route) => [route, await read(pageFile(route))])));
const missing = await read('404.html');
assert.match(missing, /<h1[^>]*>Page not found<\/h1>/);

const redirects = new Set((await read('_redirects')).trim().split(/\r?\n/));
for (const oldPath of ['/projects', '/projects/']) {
  assert.ok(redirects.has(oldPath + ' /blog/ 301'), 'Missing direct 301 for ' + oldPath);
}

const headers = await read('_headers');
for (const header of [
  'X-Content-Type-Options: nosniff',
  'Referrer-Policy: strict-origin-when-cross-origin',
  'Permissions-Policy: camera=(), geolocation=(), microphone=()',
  "Content-Security-Policy: base-uri 'self'; form-action 'none'; object-src 'none'",
]) {
  assert.ok(headers.split(/\r?\n/).some((line) => line.trim() === header), 'Missing security header: ' + header);
}


const titles = new Set();
const descriptions = new Set();
const images = new Set();
for (const [route, html] of routePages) {
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
  const meta = Object.fromEntries(tags(html, 'meta').map((item) => [item.name ?? item.property, item.content]));
  assert.ok(title && !titles.has(title), 'Missing or duplicate title on ' + route);
  assert.ok(meta.description?.trim() && !descriptions.has(meta.description), 'Missing or duplicate description on ' + route);
  titles.add(title);
  descriptions.add(meta.description);

  const canonical = new URL(route, site).href;
  assert.deepEqual(tags(html, 'link').filter((link) => link.rel === 'canonical').map((link) => link.href), [canonical]);
  assert.equal(meta['og:url'], canonical);
  assert.equal(meta['og:image'], meta['twitter:image']);
  const image = new URL(meta['og:image']);
  assert.equal(image.origin, shareOrigin);
  assert.ok(files.has(image.pathname.slice(1)) && !images.has(image.href), 'Missing or duplicate share image on ' + route);
  images.add(image.href);

  const structuredMarkup = Array.from(html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([^<]+)<\/script>/g));
  assert.equal(structuredMarkup.length, 1, 'Expected one structured data block on ' + route);
  const structuredData = JSON.parse(structuredMarkup[0][1]);
  assert.equal(structuredData['@type'], routes.get(route));
  assert.equal(structuredData.url ?? structuredData.mainEntityOfPage, canonical);
  const note = publishedNotes.get(route);
  if (route === essay || route === magnolia || note?.author === 'Jason Lyvers') {
    assert.equal(structuredData.author['@id'], new URL('/about/#jason-lyvers', site).href);
  }
  if (note) {
    assert.equal(structuredData.headline, note.title);
    assert.equal(structuredData.description, note.description);
    assert.equal(structuredData.articleSection, note.format);
    assert.deepEqual(structuredData.keywords, note.tags);
    assert.equal(structuredData.datePublished, new Date(note.pubDate).toISOString());
    if (!note.updatedDate) assert.ok(!('dateModified' in structuredData), 'Unexpected update date on ' + route);
    assert.ok(tags(html, 'time').some(({ datetime }) => datetime === structuredData.datePublished),
      'Visible and structured publication dates must match on ' + route);
    assert.ok(tags(routePages.get('/blog/'), 'a').some(({ href }) => href === route),
      'Missing Note in the collection: ' + route);
  }
}

for (const [route, html] of [...routePages, ['/404.html', missing]]) {
  assert.equal(tags(html, 'button').filter((item) => item.id === 'motion-control').length, 1);
  assert.ok(tags(html, 'a').some((item) => item.href === '#motion-control'), 'Missing footer motion shortcut on ' + route);
  for (const { href } of tags(html, 'a')) {
    if (!href) continue;
    const target = new URL(href, new URL(route, site));
    if (target.origin !== site.origin) continue;
    assert.ok(routes.has(target.pathname) || files.has(target.pathname.slice(1)), 'Broken internal link from ' + route + ': ' + href);
  }
}

const home = routePages.get('/');
const homeLinks = tags(home, 'a').map(({ href }) => href);
if (mode === 'held') {
  assert.ok(!homeLinks.includes('/reading/'), 'The empty Reading collection was promoted.');
} else {
  const essayIndex = homeLinks.indexOf(essay);
  const magnoliaIndex = homeLinks.indexOf(magnolia);
  assert.ok(essayIndex >= 0 && essayIndex < magnoliaIndex, 'The approved homepage article order changed.');
  assert.ok(homeLinks.includes('/reading/'), 'Missing Reading navigation.');
}

console.log('Release output passed (' + mode + ').');
