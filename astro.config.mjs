import { sitemapPages } from './scripts/sitemap-pages.mjs';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { writeFile } from 'node:fs/promises';
import { INDEX_THIS_BUILD, SITE_URL } from './site.config.mjs';

let eligiblePages = new Set();
const staticResponseHeaders = {
  name: 'static-response-headers',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const headers = [
        '/*',
        '  X-Content-Type-Options: nosniff',
        '  Referrer-Policy: strict-origin-when-cross-origin',
        '  Permissions-Policy: camera=(), geolocation=(), microphone=()',
        "  Content-Security-Policy: base-uri 'self'; form-action 'none'; object-src 'none'",
      ];
      if (INDEX_THIS_BUILD) {
        // Production files are also reachable through Pages deployment aliases.
        headers.push(
          '',
          'https://personal-website-alg.pages.dev/*',
          '  X-Robots-Tag: noindex',
          '',
          'https://:version.personal-website-alg.pages.dev/*',
          '  X-Robots-Tag: noindex',
        );
        eligiblePages = await sitemapPages(dir, SITE_URL);
      } else {
        headers.push('  X-Robots-Tag: noindex, nofollow, noarchive, nosnippet');
      }
      await writeFile(new URL('_headers', dir), headers.join('\n') + '\n', 'utf8');
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [
    mdx(),
    staticResponseHeaders,
    ...(INDEX_THIS_BUILD ? [sitemap({ filter: url => eligiblePages.has(url) })] : []),
  ],
});
