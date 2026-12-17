/**
 * "האם כדאי לשקול הערכת בליעה?" awareness questionnaire.
 *
 * Design rules (from the brief):
 * - Not a diagnostic tool, no score, no risk percentage.
 * - Never claims that absence of signs rules out a swallowing problem.
 * - No contact details required, nothing stored or sent anywhere.
 * - Warning signs are detected first and routed to the right urgent care.
 */

export type Frequency = "never" | "sometimes" | "often" | "unknown";

export const frequencyOptions: { value: Frequency; label: string }[] = [
  { value: "never", label: "לא" },
  { value: "sometimes", label: "לפעמים" },
  { value: "often", label: "לעיתים קרובות" },
  { value: "unknown", label: "לא בטוח/ה" },
];

export type Question = {
  id: string;
  text: string;
  hint?: string;
  /** Plain summary line used in the results list */
  summary: string;
  /** Short explanation shown next to the reported sign in results */
  why: string;
  /** Signs that on their own justify a recommendation to seek evaluation soon */
  priority?: boolean;
};

export const questions: Question[] = [
  {
    id: "cough",
    text: "יש שיעול או השתנקות בזמן אכילה או שתייה, או מיד אחריהן?",
    summary: "שיעול או השתנקות סביב הארוחה",
    why: "שיעול הוא תגובת הגנה כשמשהו מתקרב לדרכי הנשימה. כשהוא חוזר, כדאי לברר מה גורם לו.",
  },
  {
    id: "voice",
    text: "הקול נשמע ״רטוב״ או מגורגר אחרי אכילה או שתייה?",
    summary: "קול ״רטוב״ אחרי אכילה או שתייה",
    why: "קול מגורגר יכול להעיד על נוזל או שאריות ליד מיתרי הקול.",
    priority: true,
  },
  {
    id: "clearing",
    text: "יש צורך לכחכח או לנקות את הגרון במהלך הארוחה?",
    summary: "כחכוח חוזר בארוחה",
    why: "כחכוח יכול להיות ניסיון לפנות שאריות מזון מהגרון.",
  },
  {
    id: "stuck",
    text: "יש תחושה שמזון נתקע בגרון או בחזה?",
    summary: "תחושה שמזון נתקע",
    why: "תחושת תקיעה ראויה לבירור, כדי להבין אם המקור בגרון או בוושט.",
  },
  {
    id: "slow",
    text: "הארוחות נמשכות הרבה יותר מבעבר, או מסתיימות לפני שהצלחת נגמרת?",
    summary: "ארוחות ממושכות או מקוצרות",
    why: "ארוחה ארוכה ומעייפת מובילה לעיתים לאכילה מועטה.",
  },
  {
    id: "avoid",
    text: "יש הימנעות ממזונות או ממשקאות שבעבר נאכלו בלי בעיה?",
    summary: "הימנעות ממזונות מוכרים",
    why: "ויתור על מזונות הוא לעיתים התאמה שקטה לקושי.",
  },
  {
    id: "pills",
    text: "יש קושי לבלוע כדורים, או שהתחילו לרסק או לחצות אותם?",
    summary: "קושי בבליעת כדורים",
    why: "חשוב לא לרסק תרופות בלי התייעצות, וגם הקושי עצמו ראוי לבירור.",
  },
  {
    id: "chew",
    text: "יש קושי בלעיסה, או שמזון נשאר בפה אחרי הבליעה?",
    summary: "קושי בלעיסה או שאריות בפה",
    why: "לעיסה ושליטה במזון בפה הן חלק מהכנת הבליעה.",
  },
  {
    id: "fatigue",
    text: "יש עייפות ניכרת במהלך הארוחה, או שהקשיים מחמירים לקראת סופה?",
    summary: "עייפות במהלך הארוחה",
    why: "כשהשרירים מתעייפים, הבליעה יכולה להיות פחות יעילה.",
  },
  {
    id: "fear",
    text: "יש חשש או חרדה לאכול או לשתות?",
    summary: "חשש מאכילה או משתייה",
    why: "חשש עלול להוביל לאכילה ושתייה מועטות. גם הוא ראוי להתייחסות.",
  },
];

export const historyItems: { id: string; label: string; priority?: boolean }[] = [
  { id: "weight", label: "ירידה במשקל שאינה מוסברת", priority: true },
  { id: "pneumonia", label: "דלקת ריאות אחת או יותר בשנה האחרונה", priority: true },
  { id: "hospital", label: "אשפוז ממושך לאחרונה" },
];

export const conditionItems: { id: string; label: string }[] = [
  { id: "stroke", label: "אירוע מוחי (שבץ)" },
  { id: "parkinson", label: "פרקינסון" },
  { id: "dementia", label: "דמנציה" },
  { id: "neuro", label: "מחלה נוירולוגית אחרת" },
  { id: "headneck", label: "טיפול או ניתוח באזור הראש והצוואר" },
];

export type RedFlag = {
  id: string;
  label: string;
  level: "emergency" | "urgent" | "doctor";
};

export const redFlags: RedFlag[] = [
  {
    id: "breathing",
    label: "חנק, קושי בנשימה או שיעול שאינו נפסק, עכשיו",
    level: "emergency",
  },
  {
    id: "stroke-signs",
    label:
      "קושי בבליעה שהופיע פתאום, יחד עם עיוות בפנים, חולשה ביד או ברגל, או קושי בדיבור",
    level: "emergency",
  },
  {
    id: "obstruction",
    label: "מזון שנתקע ואינו יורד, עם קושי לבלוע אפילו רוק",
    level: "urgent",
  },
  {
    id: "fever",
    label: "חום, קוצר נשימה או שיעול עם ליחה, במיוחד אחרי אכילה או שתייה",
    level: "doctor",
  },
  {
    id: "intake",
    label: "כמעט אין אכילה או שתייה בימים האחרונים",
    level: "doctor",
  },
];

export const redFlagGuidance: Record<RedFlag["level"], { title: string; body: string }> = {
  emergency: {
    title: "זה מצב חירום. התקשרו עכשיו למד״א: 101",
    body: "אל תמלאו שאלון ואל תשאירו פרטים באתר. חייגו 101 ופעלו לפי הנחיות המוקדן.",
  },
  urgent: {
    title: "מומלץ לפנות לחדר מיון בהקדם",
    body: "מזון שנתקע ואינו יורד מחייב בדיקה רפואית דחופה. אם מופיע קושי בנשימה, התקשרו ל-101.",
  },
  doctor: {
    title: "מומלץ לפנות לרופא/ה עוד היום",
    body: "סימנים אלה מצריכים בדיקה רפואית. אם המצב מחמיר או מופיע קושי בנשימה, התקשרו ל-101.",
  },
};
