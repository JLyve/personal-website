import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { sitemapPages } from './sitemap-pages.mjs';
import { INDEX_THIS_BUILD, SITE_URL } from '../site.config.mjs';

const distDirectory = fileURLToPath(new URL('../dist/', import.meta.url));

async function findHTMLFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? findHTMLFiles(path) : [path];
  }));

  return files.flat().filter((file) => file.endsWith('.html'));
}

const htmlFiles = await findHTMLFiles(distDirectory);
const robots = await readFile(join(distDirectory, 'robots.txt'), 'utf8');
const headers = await readFile(join(distDirectory, '_headers'), 'utf8');
const outputFiles = await readdir(distDirectory);
const sitemapFiles = outputFiles.filter((file) => file.startsWith('sitemap'));

if (INDEX_THIS_BUILD) {
  const dist = new URL('../dist/', import.meta.url);
  const index = 'sitemap-index.xml';
  assert.equal(robots, `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/${index}\n`);
  // Check all robots directives with their actual scope, including global rules.
  const robotsRules = [];
  let scope;
  for (const line of headers.split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    if (/^\S/.test(line)) scope = line;
    if (/x-robots-tag/i.test(line)) robotsRules.push([scope, line.trim()]);
  }
  assert.deepEqual(robotsRules, [
    ['https://personal-website-alg.pages.dev/*', 'X-Robots-Tag: noindex'],
    ['https://:version.personal-website-alg.pages.dev/*', 'X-Robots-Tag: noindex'],
  ], 'Only the two Pages host rules may set X-Robots-Tag');
  const locations = async file => {
    const xml = await readFile(new URL(file, dist), 'utf8');
    return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
  };
  const chunks = sitemapFiles.filter(file => file !== index);
  assert.deepEqual((await locations(index)).sort(), chunks.map(file => `${SITE_URL}/${file}`).sort());
  const expected = await sitemapPages(dist, SITE_URL);
  assert.ok(expected.has(SITE_URL + '/'), 'Missing indexable homepage');
  assert.deepEqual((await Promise.all(chunks.map(locations))).flat().sort(), [...expected].sort());
  assert.match(await readFile(new URL('404.html', dist), 'utf8'), /name="robots" content="noindex/);
} else {
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    if (!html.includes('name="robots" content="noindex, nofollow, noarchive, nosnippet"')) {
      throw new Error(`Missing pre-launch robots metadata: ${file}`);
    }
  }

  if (!robots.includes('Disallow: /')) {
    throw new Error('Pre-launch robots.txt does not block crawling.');
  }

  if (!headers.includes('X-Robots-Tag: noindex, nofollow, noarchive, nosnippet')) {
    throw new Error('Pre-launch Cloudflare X-Robots-Tag header is missing.');
  }

  if (sitemapFiles.length > 0) {
    throw new Error(`Pre-launch build must not publish a sitemap: ${sitemapFiles.join(', ')}`);
  }
}

console.log(`Search visibility check passed (${INDEX_THIS_BUILD ? 'indexable' : 'locked'} mode).`);
