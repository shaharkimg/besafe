import { getCollection, type CollectionEntry } from 'astro:content';
import { isLive, isVisible } from './status';
import { showDrafts } from './env';
import { sections } from '../data/taxonomy';

export type Article = CollectionEntry<'articles'>;

export const articleUrl = (a: Pick<Article['data'], 'section' | 'slug'>) => `${sections[a.section].path}${a.slug}/`;

/**
 * Every article this build should render, one entry per slug.
 * In preview builds a pending revision of a live article wins, so the reviewer sees
 * the new text; `liveVersion` then holds the version production still shows.
 */
export async function getArticles() {
  const all = await getCollection('articles');
  const bySlug = new Map<string, Article[]>();
  for (const a of all) bySlug.set(a.data.slug, [...(bySlug.get(a.data.slug) ?? []), a]);

  const out: { article: Article; liveVersion?: Article }[] = [];
  for (const versions of bySlug.values()) {
    const live = versions.filter((v) => isLive(v.data.status));
    const pending = versions.filter((v) => !isLive(v.data.status));
    if (live.length > 1) throw new Error(`Two live versions of ${versions[0].data.slug}`);
    if (showDrafts && pending.length) out.push({ article: pending[0], liveVersion: live[0] });
    else if (live.length) out.push({ article: live[0] });
  }
  return out
    .filter(({ article }) => isVisible(article.data.status))
    .sort((a, b) => a.article.data.title.localeCompare(b.article.data.title, 'he'));
}

export async function articleMap() {
  const list = await getArticles();
  return new Map(list.map((x) => [x.article.data.slug, x.article]));
}
