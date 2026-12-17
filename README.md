# אסתר גורל – אתר תדמית

אתר תדמית רספונסיבי בעברית (RTL) עבור הקליניקה של אסתר גורל – ליווי נשים לחוסן, ביטחון עצמי וצמיחה אישית.

## טכנולוגיות
- **React 19** + **TypeScript**
- **Vite** (פיתוח ובנייה)
- **Oxlint** (בדיקת איכות קוד)
- **CSS** מותאם אישית

## מבנה הפרויקט
```text
esther-goral-site/
└── client/
    ├── index.html                  # כותרת, תיאור ותגיות שיתוף (Open Graph)
    ├── public/
    │   ├── favicon.svg             # אייקון האתר
    │   └── images/                 # תמונות הקליניקה ומכתבי ההמלצה
    └── src/
        ├── App.tsx                 # דף האתר הראשי ופרטי ההתקשרות
        ├── App.css                 # עיצוב האתר ורספונסיביות
        ├── main.tsx                # נקודת הכניסה של React
        ├── testimonialsData.ts     # נתוני ההמלצות
        └── components/
            └── TestimonialsSection.tsx
```

## הרצה מקומית ופיתוח
```bash
cd client
npm install
npm run dev
```

## בדיקות ובנייה לייצור (Production)
```bash
cd client
npm run lint
npm run build
```
הבנייה יוצרת את תיקיית `client/dist/` המוכנה להעלאה (Vercel / Netlify / Cloudflare Pages).
