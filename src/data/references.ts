/**
 * Professional sources cited on the site. Every source here was already cited by
 * the original site. Add a new source only after opening it and checking that it
 * supports the specific claim it is cited for.
 */
export interface Reference {
  id: string;
  label: string;
  url: string;
  publisher: string;
  /** What on the site this source supports. */
  supports: string;
}

export const references: Reference[] = [
  { id: 'asha-dysphagia', publisher: 'ASHA', label: 'ASHA · הערכה וטיפול בדיספגיה במבוגרים', url: 'https://www.asha.org/practice-portal/clinical-topics/adult-dysphagia/', supports: 'סימנים, עובדות, מיתוסים, תרחישים, שלבי הביקור, בדיקות ושאלות נפוצות' },
  { id: 'nhs-dysphagia', publisher: 'NHS', label: 'NHS · סימנים ומתי לפנות לבירור', url: 'https://www.nhs.uk/conditions/swallowing-problems-dysphagia/', supports: 'סימני אזהרה בשאלון ופנייה לבירור דחוף' },
  { id: 'mayo-dysphagia', publisher: 'Mayo Clinic', label: 'Mayo Clinic · חסימה וקשיי בליעה', url: 'https://www.mayoclinic.org/diseases-conditions/dysphagia/symptoms-causes/syc-20372028', supports: 'מזון שנתקע ומצבי חירום' },
  { id: 'nhs-stroke', publisher: 'NHS', label: 'NHS · סימני שבץ', url: 'https://www.nhs.uk/conditions/stroke/symptoms/', supports: 'זיהוי חשד לשבץ בשאלון ובהנחיות' },
  { id: 'iddsi-framework', publisher: 'IDDSI', label: 'IDDSI · סיווג מרקמים', url: 'https://www.iddsi.org/standards/framework', supports: 'מאמרי הסמכה וסיווג מרקמים' },
  { id: 'rosenbek-pas', publisher: 'Dysphagia (1996)', label: 'Rosenbek ואחרים · סולם חדירה ואספירציה', url: 'https://doi.org/10.1007/BF00417897', supports: 'המחשת חדירה ואספירציה' },
  { id: 'tasmc-dysphagia', publisher: 'המרכז הרפואי תל אביב (איכילוב)', label: 'איכילוב · הפרעות בליעה', url: 'https://www.tasmc.org.il/health/ent/dysphagia/', supports: 'הגדרה, סימנים ותפקיד הקלינאית' },
  { id: 'asha-id', publisher: 'ASHA', label: 'ASHA · מוגבלות שכלית התפתחותית והערכה מותאמת', url: 'https://www.asha.org/practice-portal/clinical-topics/intellectual-disability/', supports: 'התאמת ההערכה למבוגרים עם מוגבלות שכלית התפתחותית' },
  { id: 'asha-aac', publisher: 'ASHA', label: 'ASHA · תקשורת תומכת וחליפית', url: 'https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/', supports: 'תקשורת עם אדם שאינו נעזר בדיבור, אמצעי תקשורת והכנה למפגש' },
  { id: 'nice-cp', publisher: 'NICE', label: 'NICE · שיתוק מוחין במבוגרים', url: 'https://www.nice.org.uk/guidance/ng119/chapter/Recommendations', supports: 'תפקוד מוטורי, צרכי תקשורת ובירור קשיי בליעה במבוגרים עם שיתוק מוחין' },
];

export const referenceById = (id: string) => {
  const r = references.find((x) => x.id === id);
  if (!r) throw new Error(`Unknown reference id: ${id}`);
  return r;
};
