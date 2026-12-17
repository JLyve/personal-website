// Cloudflare Pages sets both variables. Keep the match scoped to this review branch.
export const readingReviewEnabled =
  process.env.CF_PAGES === '1' &&
  process.env.CF_PAGES_BRANCH === 'preview/reading-journal';
