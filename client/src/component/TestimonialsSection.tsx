import { testimonials, type TestimonialItem } from "../testimonialsData";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="content-section" dir="rtl">
      <div className="container">
        <h2>המלצות ומשובים</h2>
        <p className="hero-subtitle">
          מילים טובות מתהליכי ליווי, עבודה רגשית וכלים טיפוליים
        </p>

        <div className="testimonials-grid">
          {testimonials.map((item: TestimonialItem) => (
            <article key={item.id} className="pillar-card">
              {item.image && (
                <a
                  href={item.image}
                  target="_blank"
                  rel="noreferrer"
                  title="לפתיחת המכתב בגודל מלא"
                >
                  <img
                    className="testimonial-image"
                    src={item.image}
                    alt={item.title}
                  />
                </a>
              )}
              <h3>{item.title}</h3>
              <p>&ldquo;{item.quote}&rdquo;</p>
              <p>
                <strong>— {item.author}</strong>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}