import '../styles/QuoteBanner.css';

export default function QuoteBanner() {
  return (
    <section
      className="quote-banner"
      aria-label="My development philosophy"
    >
      <div className="quote-overlay" />

      <div className="quote-inner">

        <span
          className="quote-mark"
          aria-hidden="true"
        >
          “
        </span>

        <blockquote className="signature-quote">
          <p>
            Good software isn't just about making
            something work.
          </p>

          <p>
            It's about understanding who you're
            building it for.
          </p>
        </blockquote>

        <div
          className="quote-decoration"
          aria-hidden="true"
        >
          <span />
          ✦
        </div>

      </div>
    </section>
  );
}