// Only the combined Cloudflare Pages review serves both real preview entries.
export const readinessPreviewEnabled =
  process.env.CF_PAGES === '1' &&
  process.env.CF_PAGES_BRANCH === 'preview/december-11-readiness';
