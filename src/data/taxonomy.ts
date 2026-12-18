export const sections = {
  symptoms: { path: '/symptoms/', label: 'סימנים ותסמינים' },
  conditions: { path: '/conditions/', label: 'מצבים ואוכלוסיות' },
  knowledge: { path: '/knowledge/', label: 'מרכז הידע' },
  professionals: { path: '/professionals/', label: 'לאנשי מקצוע' },
} as const;
export type Section = keyof typeof sections;

export const categories = {
  understanding: 'הבנת הבליעה',
  signs: 'סימנים ותסמינים',
  aging: 'בליעה והזדקנות',
  neuro: 'מצבים נוירולוגיים',
  disability: 'מוגבלות וצרכים מורכבים',
  assessment: 'הערכה ובדיקות',
  mealtime: 'סביבת האכילה והשתייה',
  family: 'הדרכה למשפחות ולמטפלים',
  professional: 'ידע מקצועי',
  textures: 'מרקמי מזון וסמיכות נוזלים',
} as const;
export type Category = keyof typeof categories;

export const audiences = {
  adults: 'מבוגרים שחווים קושי',
  families: 'בני משפחה',
  caregivers: 'מטפלים ואנשי צוות',
  professionals: 'אנשי מקצוע',
  institutions: 'מסגרות טיפוליות',
} as const;
export type Audience = keyof typeof audiences;
