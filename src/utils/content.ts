import { getCollection, type CollectionEntry } from 'astro:content';
import { existsSync, readdirSync } from 'node:fs';

const hasMarkdownFiles = (directory: URL) =>
  existsSync(directory) &&
  readdirSync(directory, { recursive: true }).some((file) => /\.mdx?$/.test(String(file)));

type Note = CollectionEntry<'blog'>;
type PublishedNote = Note & { data: Extract<Note['data'], { status: 'published' }> };

export async function getPublishedNotes() {
  if (!hasMarkdownFiles(new URL('../content/blog', import.meta.url))) return [];
  const entries = await getCollection('blog');
  return entries.filter((entry): entry is PublishedNote => entry.data.status === 'published');
}
