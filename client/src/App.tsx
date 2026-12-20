import TestimonialsSection from "./components/TestimonialsSection";
import "./App.css";

const WHATSAPP_NUMBER = "972524509797";
const DISPLAY_PHONE = "052-450-9797";
const EMAIL_ADDRESS = "e0524509797@gmail.com";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "שלום אסתר, אשמח לשוחח ולקבל פרטים על התהליך."
)}`;

const MAILTO_URL = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
  "פנייה מהאתר – תיאום שיחת היכרות"
)}&body=${encodeURIComponent(
  "שלום אסתר,\nאשמח לשוחח ולקבל פרטים על הליווי.\n\nשם:\nטלפון:"
)}`;

export default function App() {
  return (
    <div className="site-wrapper" dir="rtl" lang="he">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-name">
            אסתר גורל
          </a>
          <nav className="nav-links" aria-label="ניווט בעמוד">
            <a href="#about">אודות</a>
            <a href="#approach">הגישה והתהליך</a>
            <a href="#tools">הכלים הטיפוליים</a>
            <a href="#referral">חיבור והפניה</a>
            <a href="#testimonials">המלצות</a>
            <a href="#contact" className="nav-cta">
              יצירת קשר
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="hero-section">
          <div className="container hero-grid">
            <div>
              <span className="hero-badge">17 שנות ליווי · גוף · רגש · נפש</span>
              <h1>אסתר גורל – חוסן, ביטחון עצמי וצמיחה אישית</h1>
              <p className="hero-subtitle">
                ליווי נשים משחיקה לחיוניות, מערפל לבהירות ומתקיעות לצמיחה.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="btn-primary">
                  לתיאום שיחת היכרות
                </a>
                <a href="#about" className="btn-secondary">
                  הכירי את הדרך שלי
                </a>
              </div>
            </div>

            <div className="hero-image-wrap">
              <img
                src="/images/clinic-main.jpg"
                alt="הקליניקה של אסתר גורל – מרחב שקט ומזמין"
              />
            </div>
          </div>
        </section>

        <section id="about" className="content-section">
          <div className="container">
            <div className="card-panel">
              <h2>אודות והגישה הטיפולית</h2>
              <p>
                כבר 17 שנה שאני מלווה נשים בתהליכי ריפוי, צמיחה והתחזקות נפשית.
                לאורך כל השנים פגשתי מאות נשים שהגיעו עם כאב, מתח, עייפות ושחיקה –
                אבל גיליתי שפעמים רבות הכאב האמיתי אינו רק בגוף. אלו נשים שנותנות
                לכולם, מחזיקות בית, משפחה, קריירה או עסק משגשג, אבל בדרך איבדו את
                עצמן.
              </p>
              <p>
                הבנתי שטיפול אמיתי חייב לראות את האדם כולו. לכן בחרתי להעמיק את
                דרכי המקצועית ולשלב בין עבודה עם הגוף והקשבה לרגש, עם מגוון
                כלים בפסיכותרפיה.
              </p>
            </div>
          </div>
        </section>

        <section id="approach" className="content-section">
          <div className="container">
            <h2>איך נראה הליווי</h2>
            <div className="pillars-grid">
              <article className="pillar-card">
                <img
                  className="pillar-image"
                  src="/images/working-with-the-body.jpeg"
                  alt="עבודה עם הגוף"
                />
                <h3>עבודה עם הגוף</h3>
                <p>עיסוי רפואי ורפלקסולוגיה כבסיס לעבודה עם הגוף.</p>
              </article>
              <article className="pillar-card">
                <img
                  className="pillar-image"
                  src="/images/listening-to-emotion.jpeg"
                  alt="הקשבה לרגש"
                />
                <h3>הקשבה לרגש</h3>
                <p>חיבור לקול הפנימי ולביטחון העצמי.</p>
              </article>
              <article className="pillar-card">
                <img
                  className="pillar-image"
                  src="/images/soul-contemplation.jpeg"
                  alt="התבוננות בנפש"
                />
                <h3>התבוננות בנפש</h3>
                <p>זיהוי הערך האישי מתוך בהירות ולא מתוך פחד.</p>
              </article>
            </div>

            <div className="card-panel">
              <p>
                היום אני מלווה נשים שמרגישות תקועות בחייהן וחסרות ביטחון להתחיל
                דברים חדשים או למצוא משמעות חדשה בחייהן. אני עוזרת להן להתחבר מחדש
                לכוחות הפנימיים שלהן, לערכן האמיתי, לקול הפנימי וליכולת לבחור
                בעצמן.
              </p>
              <p>
                אני מאמינה שבתוך כל אישה קיים כוח, חוכמה ויכולת ריפוי. לפעמים כל מה
                שהיא צריכה זו מישהי שתאמין בה עד שהיא תוכל להאמין בעצמה.
              </p>
              <p>
                אני מלווה נשים במסע החיים – מעבר מחיים של אוטומט לחיים של משמעות
                ובחירה, ולבניית חיים שיש בהם משמעות, שמחה והגשמה.
              </p>
            </div>

            <div className="gallery-section">
              <h3 className="gallery-heading">רגעים בקליניקה</h3>
              <div className="pillars-grid">
                <article className="pillar-card">
                  <img
                    className="pillar-image"
                    src="/images/stones.jpg"
                    alt="אבנים עם מסרים ונר בקליניקה"
                  />
                </article>
                <article className="pillar-card">
                  <img
                    className="pillar-image"
                    src="/images/bach-flowers.jpg"
                    alt="ערכת פרחי באך בקליניקה"
                  />
                </article>
                <article className="pillar-card">
                  <img
                    className="pillar-image"
                    src="/images/calm-detail.jpg"
                    alt="פרט אווירתי בקליניקה"
                  />
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="tools" className="content-section">
          <div className="container">
            <div className="card-panel flyer-card">
              <a
                href="/images/focus-flyer.jpg"
                target="_blank"
                rel="noreferrer"
                title="לפתיחת הכרזה בגודל מלא"
              >
                <img
                  className="flyer-image"
                  src="/images/focus-flyer.jpg"
                  alt="לשים את הפוקוס על מקור הכאב – טיפול רגשי מעמיק: גוף, נפש ותודעה"
                />
              </a>
              <div>
                <h2>הכלים הטיפוליים בליווי</h2>
                <p>
                  במרחב הבטוח והמכיל של הקליניקה אני משלבת כלים מעמיקים מגוף,
                  נפש ותודעה – ובהם NLP, SE, EFT, פסיכודרמה, דמיון מודרך, פרחי
                  באך, קלפים טיפוליים, 12 הצעדים, עיסוי רפואי ורפלקסולוגיה –
                  בהתאמה אישית לכל אחת.
                </p>
                <p>לחיצה על הכרזה תפתח אותה לצפייה מלאה.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="referral" className="content-section">
          <div className="container">
            <div className="referral-box">
              <h2>חיבור והפניה בזמן הנכון</h2>
              <p>
                אם בזמן שאת קוראת עלתה לך בראש אישה חזקה מבחוץ אבל עייפה מבפנים –
                אישה שנותנת לכולם אבל שכחה את עצמה בדרך – אשמח לחיבור בינינו.
              </p>
              <p>
                ואם עלתה לך בראש אישה או נערה שזקוקה לכך, אל תשמרי את זה לעצמך:
                לפעמים פנייה אחת בזמן הנכון יכולה להיות נקודת המפנה שלה.
              </p>
            </div>
          </div>
        </section>

        <TestimonialsSection />

        <section id="contact" className="content-section">
          <div className="container">
            <div className="card-panel contact-card">
              <h2>יצירת קשר</h2>
              <p className="contact-subtitle">
                המפגשים מתקיימים בקליניקה בהר נוף, ירושלים. לתיאום שיחת היכרות או
                לשאלות – אפשר לשלוח הודעה בוואטסאפ, להתקשר או לפנות במייל:
              </p>

              <div className="contact-actions">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  פנייה בוואטסאפ
                </a>

                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="contact-chip"
                  dir="ltr"
                >
                  {DISPLAY_PHONE}
                </a>

                <a href={MAILTO_URL} className="contact-chip" dir="ltr">
                  {EMAIL_ADDRESS}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© אסתר גורל</p>
          <p className="footer-credit">עיצוב ופיתוח: רננה יוסף</p>
        </div>
      </footer>
    </div>
  );
}