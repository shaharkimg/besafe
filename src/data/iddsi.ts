import type { Status } from '../lib/status';
/**
 * IDDSI level names for the introductory guide. The English names are the
 * official framework names. The Hebrew words are a plain-language gloss written
 * for this site, not an official translation. Pending professional review,
 * including the licence and attribution wording (see reviewNotes on /review/).
 */
export const iddsiStatus: Status = 'pending-review';
export const iddsiReviewNotes =
  'לבדוק מול iddsi.org: נוסח הייחוס והרישיון של מסגרת IDDSI, האם קיים תרגום עברי רשמי שיש להעדיף, ואת ניסוח תיאורי הרמות.';

export const drinks = [
  { n: 0, en: 'Thin', he: 'דליל', text: 'זורם כמו מים.' },
  { n: 1, en: 'Slightly Thick', he: 'סמיך מעט', text: 'סמיך מעט יותר ממים, ועדיין זורם בקשית.' },
  { n: 2, en: 'Mildly Thick', he: 'סמיך קלות', text: 'נשפך מכפית במהירות, אבל לאט יותר ממשקה דליל.' },
  { n: 3, en: 'Moderately Thick', he: 'סמיך בינוני', text: 'אפשר לשתות מכוס. שתייה בקשית דורשת מאמץ.' },
  { n: 4, en: 'Extremely Thick', he: 'סמיך מאוד', text: 'נאכל בכפית ושומר על צורתו. לא שותים אותו מכוס.' },
];
export const foods = [
  { n: 3, en: 'Liquidised', he: 'נוזלי', text: 'מזון שעבר ריסוק עד למרקם נוזלי חלק. אין צורך בלעיסה.' },
  { n: 4, en: 'Pureed', he: 'מחית', text: 'מחית חלקה ללא גושים, שנאכלת בכפית. אין צורך בלעיסה.' },
  { n: 5, en: 'Minced & Moist', he: 'טחון ולח', text: 'חתיכות קטנות מאוד, רכות ולחות. נדרשת לעיסה מועטה.' },
  { n: 6, en: 'Soft & Bite-Sized', he: 'רך ובגודל ביס', text: 'מזון רך ולח, חתוך לחתיכות בגודל ביס. נדרשת לעיסה.' },
  { n: 7, en: 'Easy to Chew', he: 'קל ללעיסה', text: 'מזון רגיל במרקם רך ועדין.' },
  { n: 7, en: 'Regular', he: 'רגיל', text: 'מזון יומיומי בכל המרקמים.' },
];
