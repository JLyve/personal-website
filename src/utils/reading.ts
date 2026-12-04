import { getCollection, type CollectionEntry } from 'astro:content';
import { readingReviewEnabled } from './readingReview';
import { readinessPreviewEnabled } from './readinessPreview';

export type ReadingEntry = CollectionEntry<'reading'>;

export async function getReadingEntries() {
  const entries = await getCollection('reading', ({ data }) =>
    data.status === 'published' || ((readingReviewEnabled || readinessPreviewEnabled) && data.status === 'preview')
  );
  return entries.sort((a, b) =>
    b.data.dateAdded.valueOf() - a.data.dateAdded.valueOf() || a.id.localeCompare(b.id)
  );
}

export function hasReadingPage(entry: ReadingEntry) {
  return Boolean(entry.body?.trim());
}
