import { readFile } from 'node:fs/promises';
import { getVisibleNotes } from '../../utils/content';
import { reviewNoteId } from '../../utils/notesReview';

// Unlike public/ assets, the proposed card should build only with its Note.
export async function getStaticPaths() {
  const notes = await getVisibleNotes();
  return notes.filter(({ id }) => id === reviewNoteId).map(({ id }) => ({ params: { note: id } }));
}

export async function GET() {
  const image = await readFile(`src/assets/social/${reviewNoteId}.png`);
  return new Response(image, { headers: { 'Content-Type': 'image/png' } });
}
