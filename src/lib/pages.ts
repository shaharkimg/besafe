import { getArticles, articleUrl } from './articles';
import { getResources, resourceUrl } from './resources';
import { tools, toolUrl } from '../data/tools';
import { glossaryStatus } from '../data/glossary';
import { trainingStatus } from '../data/services';
import { isVisible, isLive, type Status } from './status';

/** Every public page with its status and last change, for the sitemap and the review dashboard. */
export async function allPages() {
  const fixed = (path: string, title: string, status: Status = 'published') => ({ path, title, status, updated: null as Date | null, kind: 'עמוד' });
  const pages = [
    fixed('/', 'דף הבית'),
    fixed('/about/', 'נעים להכיר'),
    fixed('/services/', 'שירותים'),
    fixed('/services/swallowing-assessment/', 'הערכת בליעה קלינית'),
    fixed('/services/home-assessment/', 'הערכת בליעה בבית'),
    fixed('/services/institutional-assessment/', 'הערכה במסגרות טיפוליות'),
    fixed('/services/professional-training/', 'הדרכות לצוותים', trainingStatus),
    fixed('/symptoms/', 'סימנים לקושי בבליעה'),
    fixed('/conditions/', 'מצבים ואוכלוסיות'),
    fixed('/knowledge/', 'מרכז הידע'),
    fixed('/knowledge/glossary/', 'מילון מונחים', glossaryStatus),
    fixed('/tools/', 'כלים אינטראקטיביים'),
    fixed('/resources/', 'ארגז הכלים'),
    fixed('/professionals/', 'לאנשי מקצוע'),
    fixed('/for/adults/', 'אני חווה קושי'),
    fixed('/for/families/', 'אני מודאג לגבי אדם קרוב'),
    fixed('/faq/', 'שאלות נפוצות'),
    fixed('/contact/', 'יצירת קשר'),
    fixed('/sources/', 'מקורות מקצועיים'),
    fixed('/privacy/', 'פרטיות'),
    fixed('/accessibility/', 'הצהרת נגישות'),
    ...tools.map((t) => ({ ...fixed(toolUrl(t.slug), t.title, t.status), kind: 'כלי' })),
    ...(await getArticles()).map(({ article: a, liveVersion }) => ({
      path: articleUrl(a.data), title: a.data.title, status: a.data.status, updated: a.data.updated,
      kind: liveVersion ? 'מאמר (גרסה מורחבת)' : 'מאמר', notes: a.data.reviewNotes, unreviewed: !a.data.reviewedBy,
    })),
    ...(await getResources()).map((r) => ({
      path: resourceUrl(r.data.slug), title: r.data.title, status: r.data.status, updated: r.data.updated, kind: 'דף להדפסה', notes: r.data.reviewNotes, unreviewed: !r.data.reviewedBy,
    })),
  ];
  return pages.filter((p) => isVisible(p.status)) as (ReturnType<typeof fixed> & { notes?: string; unreviewed?: boolean })[];
}

export const indexablePages = async () => (await allPages()).filter((p) => isLive(p.status));
