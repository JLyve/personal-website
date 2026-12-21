import { readFile, readdir } from 'node:fs/promises';
import { tags } from './static-tags.mjs';

// Inspect emitted pages before @astrojs/sitemap filters its route candidates.
// Publication and fixture selection stay with the collection loaders and routes.
export async function sitemapPages(dir, site) {
  const redirects = await readFile(new URL('_redirects', dir), 'utf8');
  const sources = new Set(redirects.split(/\r?\n/).map(line => line.trim().split(/\s+/)[0]));
  const eligible = new Set();
  for (const file of await readdir(dir, { recursive: true })) {
    const path = file.replaceAll('\\', '/');
    if (path !== 'index.html' && !path.endsWith('/index.html')) continue;
    const url = new URL('/' + path.slice(0, -'index.html'.length), site);
    if (sources.has(url.pathname) || (url.pathname !== '/' && sources.has(url.pathname.slice(0, -1)))) continue;

    const html = await readFile(new URL(path, dir), 'utf8');
    const canonical = tags(html, 'link').filter(link => link.rel === 'canonical');
    if (canonical.length !== 1 || canonical[0].href !== url.href) continue;
    const meta = tags(html, 'meta');
    if (meta.some(tag => tag['http-equiv']?.toLowerCase() === 'refresh')) continue;
    const robots = meta.filter(tag => /^(robots|googlebot|bingbot)$/i.test(tag.name));
    if (robots.some(tag => /\b(noindex|none)\b/i.test(tag.content))) continue;
    eligible.add(url.href);
  }
  return eligible;
}
