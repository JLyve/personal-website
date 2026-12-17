// Cloudflare sets both variables for Pages builds.
export const notesReviewEnabled =
  process.env.CF_PAGES === '1' &&
  process.env.CF_PAGES_BRANCH === 'preview/notes-collection';
