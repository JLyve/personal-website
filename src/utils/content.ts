import { getCollection, type CollectionEntry } from 'astro:content';
import { existsSync, readdirSync } from 'node:fs';

const hasMarkdownFiles = (directory: string) =>
  existsSync(directory) &&
  readdirSync(directory, { recursive: true }).some((file) => /\.mdx?$/.test(String(file)));

type Note = CollectionEntry<'blog'>;
type VisibleNote = Note & { data: Extract<Note['data'], { status: 'published' }> };

export async function getVisibleNotes() {
  // Resolve from the project root, as the collection loader does during builds.
  if (!hasMarkdownFiles('./src/content/blog')) return [];
  const entries = await getCollection('blog');
  return entries.filter((entry): entry is VisibleNote =>
    entry.data.status === 'published'
  );
}
