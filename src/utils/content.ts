import { getCollection, type CollectionEntry } from 'astro:content';
import { existsSync, readdirSync } from 'node:fs';
import { notePreviewEnabled, reviewNoteId } from './notesReview';

const hasMarkdownFiles = (directory: string) =>
  existsSync(directory) &&
  readdirSync(directory, { recursive: true }).some((file) => /\.mdx?$/.test(String(file)));

type Note = CollectionEntry<'blog'>;
type VisibleNote = Note & { data: Exclude<Note['data'], { status: 'draft' }> };

export async function getVisibleNotes() {
  // Resolve from the project root, as the collection loader does during builds.
  if (!hasMarkdownFiles('./src/content/blog')) return [];
  const entries = await getCollection('blog');
  return entries.filter((entry): entry is VisibleNote =>
    entry.data.status === 'published' ||
    (notePreviewEnabled && entry.id === reviewNoteId && entry.data.status === 'preview')
  );
}
