# ביס-סייף

אתר סטטי, מוגש ב-Vercel.

- `source/bis-safe.html` — קובץ ה-HTML המקורי (קובץ יחיד, כל התמונות והפונטים מוטמעים בו).
- `scripts/build.py` — מפרק את הקובץ: כל תמונה ופונט נשמרים ב-`public/assets/`, והדף נשמר ב-`public/index.html`.
- `public/` — מה ש-Vercel מגיש (מוגדר ב-`vercel.json`).

לעדכון האתר: מחליפים את `source/bis-safe.html`, מריצים `python3 scripts/build.py`, ועושים commit ו-push.
