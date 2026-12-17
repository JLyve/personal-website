import { defineCollection, type SchemaContext } from 'astro:content';
import { z } from 'astro/zod';
import { existsSync, readdirSync } from 'node:fs';
import { glob, type Loader } from 'astro/loaders';
import { readingReviewEnabled } from './utils/readingReview';

const hasMarkdownFiles = (base: string) =>
  existsSync(base) &&
  readdirSync(base, { recursive: true }).some((file) => /\.mdx?$/.test(String(file)));

const emptyLoader = (name: string): Loader => ({
  name: `empty-${name}`,
  async load({ store }) {
    store.clear();
  },
});

const editorialLoader = (name: string, base: string) =>
  hasMarkdownFiles(base)
    ? glob({ pattern: '**/*.{md,mdx}', base })
    : emptyLoader(name);

const nonEmptyString = z.string().trim().min(1);
const noteFormat = z.enum(['Field Note', 'Deep Note', 'Experiment']);

const noteBase = z.object({
  title: nonEmptyString,
  description: nonEmptyString,
  updatedDate: z.coerce.date().optional(),
  heroImage: z.string().optional(),
  tags: z.array(nonEmptyString).optional(),
  homepage: z.enum(['featured', 'supporting']).optional(),
  marginalia: nonEmptyString.optional(),
});

const datedNote = noteBase.extend({ pubDate: z.coerce.date() });
const attributedNote = noteBase.extend({
  author: nonEmptyString,
  format: noteFormat,
  tags: z.array(nonEmptyString).min(1),
});

const noteSchema = z.discriminatedUnion('status', [
  datedNote.extend({
    status: z.literal('draft'),
    author: nonEmptyString.optional(),
    format: noteFormat.optional(),
  }),
  attributedNote.extend({
    status: z.literal('published'),
    pubDate: z.coerce.date(),
  }),
  attributedNote.extend({
    status: z.literal('preview'),
    pubDate: z.coerce.date().optional(),
  }),
]).superRefine((note, context) => {
  if (note.updatedDate && note.pubDate && note.updatedDate < note.pubDate) {
    context.addIssue({
      code: 'custom',
      path: ['updatedDate'],
      message: 'updatedDate cannot be earlier than pubDate',
    });
  }
});

const readingSource = z.url({ protocol: /^https?$/ });
const readingSchema = ({ image }: SchemaContext) => z.object({
  status: z.enum(['draft', 'published', 'preview']),
  sourceType: z.enum(['Book', 'Article', 'Essay', 'Research paper', 'Other']),
  title: nonEmptyString,
  sourceAuthor: nonEmptyString.optional(),
  sourceCredit: nonEmptyString.optional(),
  sourceUrl: readingSource,
  readingStatus: z.enum(['exploring', 'completed']),
  dateAdded: z.coerce.date(),
  introduction: nonEmptyString,
  reflection: nonEmptyString,
  commentary: z.object({
    title: nonEmptyString,
    subtitle: nonEmptyString.optional(),
    author: nonEmptyString,
  }).optional(),
  image: z.object({
    file: image(),
    alt: z.string(),
  }).optional(),
});

const reading = defineCollection({
  loader: editorialLoader('reading', './src/content/reading'),
  schema: readingSchema,
});

const readingExamples = defineCollection({
  loader: readingReviewEnabled
    ? editorialLoader('readingExamples', './src/fixtures/reading')
    : emptyLoader('readingExamples'),
  schema: (context) => readingSchema(context).extend({
    sourceUrl: z.union([readingSource, z.string().regex(/^\/reading\/review\/sources\/#[-a-z]+$/)]),
  }),
});

const blog = defineCollection({
  loader: editorialLoader('blog', './src/content/blog'),
  schema: noteSchema,
});

export const collections = { blog, reading, readingExamples };
