import type { Status } from '../lib/status';
/** Interactive tools. New tools wait for the clinician's review before going live. */
export const tools: { slug: string; title: string; text: string; status: Status }[] = [
  { slug: 'swallowing-questionnaire', title: 'שאלון מודעות: האם כדאי לשקול הערכת בליעה?', text: 'שש שאלות לעצמכם, לבן משפחה או לאדם שאתם מלווים. בלי ציון ובלי אבחנה. התשובות לא נשמרות.', status: 'published' },
  { slug: 'swallowing-anatomy', title: 'מסלול הבליעה', text: 'המחשה של מסלול הביס: בליעה תקינה, חדירה לגרון, אספירציה ואספירציה שקטה.', status: 'published' },
  { slug: 'myths-and-facts', title: 'מיתוס או עובדה?', text: 'משפטים נפוצים על בליעה, והסבר קצר לכל אחד.', status: 'published' },
  { slug: 'mealtime-scenarios', title: 'מה השתנה בארוחה? תרחישים מהשטח', text: 'רגעים מההוסטל, מהמחלקה ומהבית, ומה אפשר ללמוד מהם.', status: 'published' },
  { slug: 'mealtime-journal', title: 'יומן תצפית בארוחות', text: 'לרשום מה ראיתם בארוחות, להדפיס ולהביא לשיחה עם הצוות. נשמר רק במכשיר שלכם.', status: 'pending-review' },
  { slug: 'iddsi-guide', title: 'מדריך היכרות עם IDDSI', text: 'מה המספרים והשמות של רמות IDDSI אומרים, כדי להבין הנחיה שקיבלתם. לא לבחירת מרקם.', status: 'pending-review' },
];
export const toolUrl = (slug: string) => `/tools/${slug}/`;
export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug)!;
