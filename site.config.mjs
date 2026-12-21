const productionOrigin = 'https://jasonlyvers.com';
export const SITE_URL = process.env.SITE_URL ?? productionOrigin;

// PR #19 is public. Only a separate owner-approved indexing PR may change this.
export const SITE_INDEXING_ENABLED = false;

// Both environments use the same canonical origin. Require an independent
// Production-only Pages variable as well as the platform's build context.
export const INDEX_THIS_BUILD = SITE_INDEXING_ENABLED &&
  process.env.CF_PAGES === '1' &&
  process.env.CF_PAGES_BRANCH === 'main' &&
  process.env.SEARCH_ENVIRONMENT === 'production' &&
  process.env.SITE_URL === productionOrigin;
