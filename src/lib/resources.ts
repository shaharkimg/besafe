import { getCollection, type CollectionEntry } from 'astro:content';
import { isVisible } from './status';

export type Resource = CollectionEntry<'resources'>;
export const resourceUrl = (slug: string) => `/resources/${slug}/`;

/** Resources this build should include, live ones first. */
export async function getResources() {
  const all = await getCollection('resources', (r) => isVisible(r.data.status));
  const order = (r: Resource) => (r.data.status === 'published' || r.data.status === 'approved' ? 0 : 1);
  return all.sort((a, b) => order(a) - order(b) || a.data.title.localeCompare(b.data.title, 'he'));
}
