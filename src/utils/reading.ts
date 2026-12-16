import { getCollection, type CollectionEntry } from 'astro:content';
import { readingReviewEnabled } from './readingReview';
import { readinessPreviewEnabled } from './readinessPreview';

export type ReadingEntry = CollectionEntry<'reading'> | CollectionEntry<'readingExamples'>;

const newestFirst = (a: ReadingEntry, b: ReadingEntry) =>
  b.data.dateAdded.valueOf() - a.data.dateAdded.valueOf() || a.id.localeCompare(b.id);

export async function getReadingEntries() {
  const entries = await getCollection('reading', ({ data }) =>
    data.status === 'published' || ((readingReviewEnabled || readinessPreviewEnabled) && data.status === 'preview')
  );
  return entries.sort(newestFirst);
}

export async function getReadingExamples() {
  if (!readingReviewEnabled) return [];
  const entries = await getCollection('readingExamples', ({ data }) => data.status === 'published');
  return entries.sort(newestFirst);
}

export function hasReadingPage(entry: ReadingEntry) {
  return Boolean(entry.body?.trim());
}
