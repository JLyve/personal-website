// Cloudflare sets both variables for Pages builds.
export const notesReviewEnabled =
  process.env.CF_PAGES === '1' &&
  process.env.CF_PAGES_BRANCH === 'preview/notes-collection';

// Keep this editorial review separate from the collection fixtures.
export const reviewNoteId = 'what-is-worth-cultivating';
export const notePreviewEnabled =
  process.env.CF_PAGES === '1' &&
  process.env.CF_PAGES_BRANCH === `review/${reviewNoteId}`;
