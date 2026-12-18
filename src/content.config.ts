import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { STATUSES } from './lib/status';
import { categories, sections, audiences } from './data/taxonomy';

const keys = <T extends object>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

/**
 * Articles. One Markdown file per article in src/content/articles/.
 *
 * To expand a live article without touching it, add a second file with the same
 * `slug` and a non-live status (for example `pending-review`). Preview builds show
 * the new version for review; production keeps the live one until the new file's
 * status changes to `approved` and the old file is deleted.
 */
const articles = defineCollection({
  // Ids come from file names, so a pending revision can share its article's slug.
  loader: glob({ pattern: '**/*.md', base: './src/content/articles', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    section: z.enum(keys(sections)),
    category: z.enum(keys(categories)),
    status: z.enum(STATUSES),
    title: z.string(),
    /** Search-result title, if it should differ from the H1. The brand is appended automatically. */
    seoTitle: z.string().optional(),
    description: z.string().max(170),
    /** One-line lead under the title. */
    deck: z.string(),
    /** A short, direct answer to the article's question, shown first. */
    answer: z.string().optional(),
    audiences: z.array(z.enum(keys(audiences))).default([]),
    art: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    /** Who reviewed the content professionally, once reviewed. */
    reviewedBy: z.string().nullable().default(null),
    reviewedOn: z.coerce.date().nullable().default(null),
    references: z.array(z.string()).default([]),
    faq,
    related: z.array(z.string()).default([]),
    /** Which contact path fits after reading. */
    cta: z.enum(['private', 'institution', 'family', 'general']).default('general'),
    /** The old in-page address (#/learn/<legacy>/) that redirects here. */
    legacy: z.string().optional(),
    /** Content for reuse in other formats. Never published automatically. */
    social: z
      .object({
        summary: z.string(),
        post: z.string().optional(),
        videoScript: z.string().optional(),
      })
      .optional(),
    /** Editorial notes for the reviewer. Shown only on the review dashboard. */
    reviewNotes: z.string().optional(),
  }),
});

/** Printable resources for the toolkit (ארגז הכלים לאכילה ולבליעה). */
const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    status: z.enum(STATUSES),
    title: z.string(),
    description: z.string().max(170),
    /** Why the resource exists and who it is for, shown on its landing page. */
    purpose: z.string(),
    audiences: z.array(z.enum(keys(audiences))).default([]),
    art: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    reviewedBy: z.string().nullable().default(null),
    references: z.array(z.string()).default([]),
    /** Printable sheet layout: a checklist, a fill-in table, or plain sections. */
    layout: z.enum(['checklist', 'table', 'sections', 'board']).default('checklist'),
    related: z.array(z.string()).default([]),
    limitations: z.string(),
    reviewNotes: z.string().optional(),
  }),
});

export const collections = { articles, resources };
