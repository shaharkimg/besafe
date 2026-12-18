import type { Status } from '../lib/status';
/** Myth-or-fact statements. [statement, isFact, explanation, status] */
export const myths: { text: string; fact: boolean; explain: string; status: Status; topic: string }[] = [
  { text: 'בלי שיעול אין קושי בבליעה.', fact: false, explain: 'אספירציה יכולה להתרחש גם ללא שיעול.', status: 'published', topic: 'אספירציה שקטה' },
  { text: 'רק בגיל מבוגר מופיעים קשיי בליעה.', fact: false, explain: 'שינויים עצביים או מבניים עלולים להשפיע על הבליעה בגילים שונים.', status: 'published', topic: 'בליעה והזדקנות' },
  { text: 'כל קושי מחייב שינוי במרקם המזון.', fact: false, explain: 'הבחירה תלויה בסיבה לקושי, בתפקוד ובהעדפות האישיות.', status: 'published', topic: 'מרקמים' },
  { text: 'שיעול בזמן שתייה עשוי להצדיק בירור.', fact: true, explain: 'במיוחד כשמדובר בשינוי או בתופעה חוזרת, חשוב לדווח לרופא.', status: 'published', topic: 'שיעול' },
  { text: 'הערכה קלינית במחלקה שוללת אספירציה בוודאות.', fact: false, explain: 'כדי לראות אם חומר עבר מתחת למיתרי הקול נדרשת בדיקה מכשירנית מתאימה.', status: 'published', topic: 'הערכה קלינית' },
  { text: 'התאמות בארוחה צריכות להיות אישיות.', fact: true, explain: 'יש לשקול גם נוחות, תזונה, שתייה ואיכות חיים.', status: 'published', topic: 'סביבת האכילה' },
  // New items, pending professional review.
  { text: 'קושי בבליעה הוא חלק בלתי נמנע מההזדקנות.', fact: false, explain: 'עם השנים חלים שינויים בשרירים ובתחושה, אבל קושי חדש או מחמיר בארוחות מצדיק בירור ואינו "סתם גיל".', status: 'pending-review', topic: 'בליעה והזדקנות' },
  { text: 'אם אדם שותה פחות בגלל קושי בבליעה, כדאי לברר גם את כמות השתייה הכוללת.', fact: true, explain: 'הימנעות משתייה עלולה להשפיע על מצב הנוזלים בגוף. חשוב לספר על כך לרופא ולצוות המטפל.', status: 'pending-review', topic: 'שתייה' },
  { text: 'טלוויזיה פתוחה ורעש בחדר האוכל לא משפיעים על הארוחה.', fact: false, explain: 'לחלק מהאנשים, ובמיוחד לאנשים עם דמנציה או קשב מופחת, סביבה רועשת עלולה להקשות על הריכוז באכילה ובשתייה.', status: 'pending-review', topic: 'סביבת האכילה' },
  { text: 'מי שמאכיל אדם אחר יכול להשפיע על קצב הארוחה.', fact: true, explain: 'קצב ההגשה, גודל הכפית והמתנה לסימן מהאדם הם חלק מהסיוע בארוחה. ההמלצות המתאימות נקבעות באופן אישי.', status: 'pending-review', topic: 'סיוע באכילה' },
  { text: 'אפשר לבחור לבד רמת IDDSI מתאימה לפי טבלה באינטרנט.', fact: false, explain: 'הסולם מתאר מרקמים, אבל ההחלטה איזה מרקם מתאים לאדם מסוים נעשית בהערכה מקצועית.', status: 'pending-review', topic: 'מרקמים' },
  { text: 'הערכת בליעה כוללת גם שיחה על מה שחשוב לאדם בארוחה.', fact: true, explain: 'העדפות, הרגלים ואיכות חיים הם חלק מגיבוש ההמלצות, לצד הבטיחות.', status: 'pending-review', topic: 'הערכה קלינית' },
];
