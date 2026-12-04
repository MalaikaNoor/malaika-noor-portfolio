import { ArrowRight } from 'lucide-react';
import '../styles/NoorlineFeature.css';

export default function NoorlineFeature() {
  return (
    <section className="noorline-feature" id="noorline">
      <div className="noorline-inner">

        <div className="noorline-content">

          <div className="noorline-eyebrow">
            Founder · Web Developer
            <span aria-hidden="true">✦</span>
          </div>

          <h2>Noorline Studio</h2>

          <div className="noorline-description">
            <p>
              I founded <strong>Noorline Studio</strong> to
              bring together two things I enjoy: building
              software and understanding what people
              actually need from it.
            </p>

            <p>
              Through Noorline Studio, I worked directly
              with clients, taking projects from initial
              discovery and design through development,
              testing and deployment, creating thoughtful
              digital experiences for small businesses
              and professionals.
            </p>
          </div>

          <div className="noorline-actions">
            <a
              href="https://noorlinestudio.com.au"
              target="_blank"
              rel="noopener noreferrer"
              className="noorline-button noorline-primary"
            >
              Visit Noorline Studio
              <ArrowRight size={15} />
            </a>

            <a
              href="#work"
              className="noorline-button noorline-secondary"
            >
              View Client Work
              <ArrowRight size={15} />
            </a>
          </div>

        </div>

        <div className="noorline-visual">
          <img
            src="/images/noorline-feature.jpg"
            alt="Noorline Studio website displayed on a laptop"
            loading="lazy"
          />
        </div>

      </div>
    </section>
  );
}