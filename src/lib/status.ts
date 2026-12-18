import { showDrafts } from './env';

/**
 * Editorial workflow for every piece of content (articles, tools, resources,
 * glossary terms, myths, scenarios, FAQ answers, service pages).
 *
 *   draft            – being written; not ready for review
 *   pending-review   – waiting for the clinician's professional review
 *   approved         – approved by the clinician; goes live on the next production build
 *   published        – live
 *   needs-update     – live content flagged for revision; stays live until changed
 */
export const STATUSES = ['draft', 'pending-review', 'approved', 'published', 'needs-update'] as const;
export type Status = (typeof STATUSES)[number];

export const LIVE: readonly Status[] = ['approved', 'published', 'needs-update'];

export const isLive = (s: Status) => LIVE.includes(s);

/** Whether this build includes content with the given status. */
export const isVisible = (s: Status) => showDrafts || isLive(s);

export const statusLabel: Record<Status, string> = {
  draft: 'טיוטה',
  'pending-review': 'ממתין לבדיקה מקצועית',
  approved: 'אושר לפרסום',
  published: 'פורסם',
  'needs-update': 'דורש עדכון',
};
