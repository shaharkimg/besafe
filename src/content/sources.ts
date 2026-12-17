/**
 * Professional sources database.
 * Every clinical claim on the site references one or more ids from here.
 * The /sources page renders this list and shows where each source is used.
 */

export type Source = {
  id: string;
  /** Short label for inline citations */
  short: string;
  title: string;
  publisher: string;
  year: number | string;
  url: string;
  kind: "guideline" | "review" | "study" | "standard" | "patient-info" | "regulation";
  /** What we use it for (Hebrew, one line) */
  usedFor: string;
};

export const sources: Source[] = [
  {
    id: "asha-adult-dysphagia",
    short: "ASHA, Adult Dysphagia",
    title: "Adult Dysphagia (Practice Portal)",
    publisher: "American Speech-Language-Hearing Association",
    year: "עדכון שוטף",
    url: "https://www.asha.org/practice-portal/clinical-topics/adult-dysphagia/",
    kind: "guideline",
    usedFor: "סימנים, תהליך הערכה קלינית, אספירציה שקטה, תפקיד קלינאית התקשורת",
  },
  {
    id: "asha-screening",
    short: "ASHA, Swallowing Screening",
    title: "Swallowing Screening (Practice Portal)",
    publisher: "American Speech-Language-Hearing Association",
    year: "עדכון שוטף",
    url: "https://www.asha.org/practice-portal/clinical-topics/adult-dysphagia/swallowing-screening/",
    kind: "guideline",
    usedFor: "מגבלות בדיקות ליד המיטה בזיהוי אספירציה",
  },
  {
    id: "asha-public",
    short: "ASHA, מידע לציבור",
    title: "Swallowing Disorders in Adults",
    publisher: "American Speech-Language-Hearing Association",
    year: "עדכון שוטף",
    url: "https://www.asha.org/public/speech/swallowing/swallowing-disorders-in-adults/",
    kind: "patient-info",
    usedFor: "שלבי הבליעה, סיבות נפוצות וסימנים",
  },
  {
    id: "nhs-dysphagia",
    short: "NHS, Dysphagia",
    title: "Swallowing problems (dysphagia)",
    publisher: "NHS (UK)",
    year: "עדכון שוטף",
    url: "https://www.nhs.uk/symptoms/swallowing-problems-dysphagia/",
    kind: "patient-info",
    usedFor: "סימנים, מתי לפנות לבירור דחוף, סיבוכים אפשריים",
  },
  {
    id: "essd-2016",
    short: "Baijens et al., 2016 (ESSD-EUGMS)",
    title:
      "European Society for Swallowing Disorders - European Union Geriatric Medicine Society white paper: oropharyngeal dysphagia as a geriatric syndrome",
    publisher: "Clinical Interventions in Aging, 11:1403-1428",
    year: 2016,
    url: "https://researchonline.jcu.edu.au/49436/",
    kind: "guideline",
    usedFor: "שכיחות בגיל המבוגר, תת-אבחון, סיבוכים תזונתיים ונשימתיים",
  },
  {
    id: "rofes-2011",
    short: "Rofes et al., 2011",
    title:
      "Diagnosis and management of oropharyngeal dysphagia and its nutritional and respiratory complications in the elderly",
    publisher: "Gastroenterology Research and Practice",
    year: 2011,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2929516/",
    kind: "review",
    usedFor: "בטיחות ויעילות הבליעה, אספירציה ללא שיעול, סיכון לתת-תזונה",
  },
  {
    id: "matsuo-palmer-2008",
    short: "Matsuo & Palmer, 2008",
    title: "Anatomy and physiology of feeding and swallowing: normal and abnormal",
    publisher: "Physical Medicine and Rehabilitation Clinics of North America, 19(4):691-707",
    year: 2008,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2597750/",
    kind: "review",
    usedFor: "אנטומיה ופיזיולוגיה של הבליעה, שלבי הבליעה, ההבדל בין לעיסה לבליעה",
  },
  {
    id: "rosenbek-1996",
    short: "Rosenbek et al., 1996",
    title: "A penetration-aspiration scale",
    publisher: "Dysphagia, 11(2):93-98",
    year: 1996,
    url: "https://pubmed.ncbi.nlm.nih.gov/8721066/",
    kind: "study",
    usedFor: "הגדרת חדירה (Penetration) לעומת אספירציה",
  },
  {
    id: "ramsey-2005",
    short: "Ramsey et al., 2005",
    title: "Silent aspiration: what do we know?",
    publisher: "Dysphagia, 20(3):218-225",
    year: 2005,
    url: "https://link.springer.com/doi/10.1007/s00455-005-0018-9",
    kind: "review",
    usedFor: "אספירציה שקטה: שכיחות, גורמים ומשמעות",
  },
  {
    id: "martino-2005",
    short: "Martino et al., 2005",
    title: "Dysphagia after stroke: incidence, diagnosis, and pulmonary complications",
    publisher: "Stroke, 36(12):2756-2763",
    year: 2005,
    url: "https://pubmed.ncbi.nlm.nih.gov/16269630/",
    kind: "review",
    usedFor: "שכיחות קשיי בליעה לאחר שבץ ותלות השכיחות בשיטת הבדיקה",
  },
  {
    id: "kalf-2012",
    short: "Kalf et al., 2012",
    title: "Prevalence of oropharyngeal dysphagia in Parkinson's disease: a meta-analysis",
    publisher: "Parkinsonism & Related Disorders, 18(4):311-315",
    year: 2012,
    url: "https://pubmed.ncbi.nlm.nih.gov/?term=Kalf+2012+prevalence+oropharyngeal+dysphagia+Parkinson%27s+disease+meta-analysis",
    kind: "review",
    usedFor: "שכיחות קשיי בליעה בפרקינסון ופער בין דיווח עצמי לבדיקה",
  },
  {
    id: "alagiakrishnan-2013",
    short: "Alagiakrishnan et al., 2013",
    title:
      "Evaluation and management of oropharyngeal dysphagia in different types of dementia: a systematic review",
    publisher: "Archives of Gerontology and Geriatrics, 56(1):1-9",
    year: 2013,
    url: "https://pubmed.ncbi.nlm.nih.gov/22608838/",
    kind: "review",
    usedFor: "קשיי בליעה בסוגי דמנציה שונים",
  },
  {
    id: "langmore-1998",
    short: "Langmore et al., 1998",
    title: "Predictors of aspiration pneumonia: how important is dysphagia?",
    publisher: "Dysphagia, 13(2):69-81",
    year: 1998,
    url: "https://doi.org/10.1007/PL00009559",
    kind: "study",
    usedFor: "הקשר בין בליעה, תלות באכילה, היגיינת פה ודלקת ריאות",
  },
  {
    id: "sjogren-2008",
    short: "Sjögren et al., 2008",
    title:
      "A systematic review of the preventive effect of oral hygiene on pneumonia and respiratory tract infection in elderly people in hospitals and nursing homes",
    publisher: "Journal of the American Geriatrics Society, 56(11):2124-2130",
    year: 2008,
    url: "https://pubmed.ncbi.nlm.nih.gov/18795989/",
    kind: "review",
    usedFor: "היגיינת פה ודלקות ריאה בגיל המבוגר",
  },
  {
    id: "steele-2015",
    short: "Steele et al., 2015",
    title:
      "The influence of food texture and liquid consistency modification on swallowing physiology and function: a systematic review",
    publisher: "Dysphagia, 30(1):2-26",
    year: 2015,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4342510/",
    kind: "review",
    usedFor: "השפעת סמיכות נוזלים ומרקם מזון: יתרונות ומחירים",
  },
  {
    id: "schiele-2013",
    short: "Schiele et al., 2013",
    title:
      "Difficulties swallowing solid oral dosage forms in a general practice population: prevalence, causes, and relationship to dosage forms",
    publisher: "European Journal of Clinical Pharmacology, 69(4):937-948",
    year: 2013,
    url: "https://pubmed.ncbi.nlm.nih.gov/23052416/",
    kind: "study",
    usedFor: "קושי בבליעת כדורים ושינויים עצמאיים בתרופות",
  },
  {
    id: "iddsi",
    short: "IDDSI Framework",
    title: "The IDDSI Framework",
    publisher: "International Dysphagia Diet Standardisation Initiative",
    year: "עדכון שוטף",
    url: "https://iddsi.org/framework/",
    kind: "standard",
    usedFor: "שפה בינלאומית אחידה למרקמי מזון וסמיכות משקאות",
  },
  {
    id: "cichero-2017",
    short: "Cichero et al., 2017",
    title:
      "Development of international terminology and definitions for texture-modified foods and thickened fluids used in dysphagia management: the IDDSI framework",
    publisher: "Dysphagia, 32(2):293-314",
    year: 2017,
    url: "https://pubmed.ncbi.nlm.nih.gov/27913916/",
    kind: "study",
    usedFor: "רקע ופיתוח מסגרת IDDSI",
  },
  {
    id: "moh-textures",
    short: "משרד הבריאות, מרקמי מזון ומשקאות",
    title: "הנחיות לאחידות במינוח מרקמי מזון ומשקאות",
    publisher: "משרד הבריאות",
    year: "ראו מסמך",
    url: "https://www.gov.il/BlobFolder/policy/guidelines-terminology-uniformity-food-beverage-textures/he/files_regulation_guidelines-terminology-uniformity-food-beverage-textures.pdf",
    kind: "regulation",
    usedFor: "מינוח מרקמים בישראל ועבודת צוות קלינאית תקשורת ודיאטנית",
  },
  {
    id: "moh-license",
    short: "משרד הבריאות, מאגר בעלי רישיון",
    title: "חיפוש במאגרים של בעלי רישיון במקצועות הרפואה והבריאות",
    publisher: "משרד הבריאות",
    year: "שירות מקוון",
    url: "https://www.gov.il/he/service/licensed-medical-practitioners",
    kind: "regulation",
    usedFor: "אימות רישיון של קלינאית תקשורת",
  },
];

export const sourceById = (id: string) => sources.find((s) => s.id === id);
