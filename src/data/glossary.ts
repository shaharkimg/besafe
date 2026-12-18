import type { Status } from '../lib/status';
/** Hebrew/English glossary. New content: pending the clinician's review. */
export const glossaryStatus: Status = 'pending-review';

export const glossary: { he: string; en: string; text: string; see?: string }[] = [
  { he: 'דיספגיה', en: 'Dysphagia', text: 'השם המקצועי לקושי בבליעה. הקושי יכול להיות בכל שלב: בהכנת הביס בפה, בהעברתו ללוע או במעבר בוושט.', see: '/symptoms/swallowing-difficulty-signs/' },
  { he: 'אספירציה', en: 'Aspiration', text: 'מעבר של מזון, נוזל או רוק מתחת למיתרי הקול אל קנה הנשימה.', see: '/knowledge/aspiration-and-silent-aspiration/' },
  { he: 'אספירציה שקטה', en: 'Silent aspiration', text: 'אספירציה שאין לה תגובה גלויה, כמו שיעול. אי אפשר לשלול אותה בהתבוננות בארוחה בלבד.', see: '/knowledge/aspiration-and-silent-aspiration/' },
  { he: 'חדירה לגרון', en: 'Laryngeal penetration', text: 'חומר שנכנס לפתח הגרון אבל נשאר מעל מיתרי הקול, בלי לעבור מתחתיהם.', see: '/tools/swallowing-anatomy/' },
  { he: 'לוע', en: 'Pharynx', text: 'החלל שמאחורי הפה והאף, שדרכו עוברים גם האוויר וגם הביס.' },
  { he: 'ושט', en: 'Esophagus', text: 'הצינור שמוביל את המזון מהלוע אל הקיבה.' },
  { he: 'קנה הנשימה', en: 'Trachea', text: 'הצינור שמוביל אוויר אל הריאות. הוא נמצא לפני הוושט.' },
  { he: 'מיתרי הקול', en: 'Vocal folds', text: 'שני קפלים בגרון שמשמשים להפקת קול. בזמן הבליעה הם נסגרים ומגינים על דרכי הנשימה.' },
  { he: 'מכסה הגרון', en: 'Epiglottis', text: 'דש סחוסי שמתהפך בזמן הבליעה ועוזר להסיט את הביס מפתח הגרון.' },
  { he: 'שאריות', en: 'Residue', text: 'מזון או נוזל שנשארים בפה או בלוע אחרי הבליעה.' },
  { he: 'קול רטוב', en: 'Wet voice', text: 'קול שנשמע מגרגר או ״רטוב״ אחרי אכילה או שתייה. סימן שכדאי לספר עליו לצוות המטפל.', see: '/symptoms/coughing-while-eating-drinking/' },
  { he: 'הערכת בליעה קלינית', en: 'Clinical swallow evaluation', text: 'הערכה של קלינאית תקשורת שכוללת שיחה, בדיקת תפקודי הפה והבליעה ולפי הצורך תצפית באכילה ובשתייה.', see: '/services/swallowing-assessment/' },
  { he: 'FEES', en: 'Fiberoptic Endoscopic Evaluation of Swallowing', text: 'בדיקה שבה מחדירים סיב אופטי דק דרך האף כדי לראות את הלוע ואת הגרון לפני הבליעה ואחריה.', see: '/knowledge/clinical-assessment-fees-vfss/' },
  { he: 'VFSS', en: 'Videofluoroscopic Swallow Study', text: 'צילום רנטגן בתנועה בזמן בליעה של מזון ונוזלים עם חומר ניגוד.', see: '/knowledge/clinical-assessment-fees-vfss/' },
  { he: 'IDDSI', en: 'International Dysphagia Diet Standardisation Initiative', text: 'מסגרת בינלאומית שמגדירה שמות ומספרים אחידים לרמות של מרקמי מזון ושל סמיכות משקאות.', see: '/knowledge/iddsi-introduction/' },
  { he: 'סמיכות נוזלים', en: 'Liquid thickness', text: 'עד כמה משקה זורם. שינוי בסמיכות נעשה רק לפי הנחיה אישית אחרי הערכה.', see: '/knowledge/food-and-liquid-texture-changes/' },
  { he: 'קלינאית תקשורת', en: 'Speech-language pathologist (SLP)', text: 'אשת מקצוע שעוסקת בתקשורת, בדיבור, בשפה ובבליעה, וביניהן בהערכה ובטיפול בקשיי בליעה.', see: '/knowledge/when-to-see-slp-for-swallowing/' },
  { he: 'תקשורת תומכת וחליפית', en: 'Augmentative and alternative communication (AAC)', text: 'דרכים לתקשר בלי דיבור או בנוסף לו, למשל לוח תמונות, סימנים או מכשיר תקשורת.', see: '/knowledge/swallowing-assessment-without-speech/' },
  { he: 'רפלוקס', en: 'Reflux', text: 'עלייה של תוכן הקיבה אל הוושט. יכול לגרום לצרבת או לשיעול, ולעיתים מתבלבלים בינו לבין קושי בבליעה.' },
];
