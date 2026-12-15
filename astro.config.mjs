import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { writeFile } from 'node:fs/promises';
import { SITE_INDEXING_ENABLED } from './site.config.mjs';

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
      if (!SITE_INDEXING_ENABLED) {
        headers.push('  X-Robots-Tag: noindex, nofollow, noarchive, nosnippet');
      }
      await writeFile(new URL('_headers', dir), headers.join('\n') + '\n', 'utf8');
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://personal-website-alg.pages.dev',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    staticResponseHeaders,
    ...(SITE_INDEXING_ENABLED ? [sitemap()] : []),
  ],
});
