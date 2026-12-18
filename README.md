# ביס-סייף

אתר רב־עמודי ב-[Astro](https://astro.build), מוגש ב-Vercel. העיצוב, הצבעים, האנימציות והכלים של האתר המקורי נשמרו. התוכן מחולק לעמודים נפרדים שמנועי חיפוש יכולים לסרוק.

## מבנה

| תיקייה | מה יש בה |
|---|---|
| `src/config/business.ts` | **כל הפרטים העסקיים והפרטים על הקלינאית.** שדה ריק אינו מוצג באתר. |
| `src/content/articles/` | מאמרים, קובץ Markdown לכל מאמר. |
| `src/content/resources/` | דפים להדפסה ("ארגז הכלים"). |
| `src/data/` | שאלות נפוצות, מיתוסים, תרחישים, מילון מונחים, כלים, מקורות. |
| `src/pages/` | הכתובות של האתר. |
| `src/styles/original.css` | ה-CSS של האתר המקורי. `site.css` מוסיף עליו. |
| `source/bis-safe.html` | הקובץ המקורי, לארכיון. |
| `docs/` | דוח, רשימת השקה ותהליך עבודה עריכתי. |

## תוכן ואישור מקצועי

לכל פריט תוכן יש `status`: `draft`, `pending-review`, `approved`, `published` או `needs-update`.

- **באתר החי** (פריסת production) נבנה רק תוכן `approved`, `published` או `needs-update`, וכל העמודים פתוחים לאינדוקס.
- **בתצוגה המקדימה** (כל פריסה אחרת, וגם מקומית) מוצגות גם טיוטות עם פס צהוב, כל העמודים `noindex`, ו-`/review/` מרכז את כל מה שממתין לבדיקה.

פירוט מלא: [docs/EDITORIAL-WORKFLOW.md](docs/EDITORIAL-WORKFLOW.md).

## פקודות

```sh
npm install
npm run dev                # שרת פיתוח, כולל טיוטות
npm run build              # בנייה במצב תצוגה מקדימה
npm run build:production   # בנייה כמו באתר החי (בלי טיוטות)
npm test                   # בנייה לייצור + בדיקות סטטיות + בדיקות דפדפן ונגישות
npm run images             # יצירה מחדש של תמונת השיתוף ואייקון האתר
```

הבדיקות משתמשות ב-Playwright ו-Chromium שמותקנים במכונה (לא כתלות של הפרויקט).

## הגדרות (משתני סביבה)

ראו `.env.example`. ב-Vercel: Project → Settings → Environment Variables. אף משתנה אינו חובה: בלי משתני הטופס, הטופס מוצג כלא פעיל עם הסבר כן.

## פריסה

- push לענף `main` מפרסם לאתר החי.
- push לכל ענף אחר יוצר תצוגה מקדימה מוגנת: רק מי שמחובר לחשבון ה-Vercel של הפרויקט יכול לפתוח אותה (Vercel Authentication).
- `vercel.json` מגדיר את הבנייה (`npm run build:vercel`), ו-`scripts/vercel-headers.mjs` מוסיף כותרות אבטחה.
