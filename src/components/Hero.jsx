
import { ArrowRight, Download } from 'lucide-react';
import '../styles/Hero.css';

function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-image" aria-hidden="true" />
            <div className="hero-overlay" aria-hidden="true" />

            <div className="hero-inner">
                <div className="hero-content">

                    <p className="hero-eyebrow">
                        Software Engineer
                        <span>·</span>
                        AI
                        <span>·</span>
                        Digital Experiences
                    </p>

                    <h1 className="hero-title">
                        MALAIKA
                        <span>NOOR</span>
                    </h1>

                    <div className="hero-statement">
                        <span className="hero-decoration" aria-hidden="true">
                            ✦
                        </span>

                        <p>
                            I build thoughtful digital experiences
                            where technology, people and design
                            come together.
                        </p>
                    </div>

                    <p className="hero-description">
                        Software Engineering graduate with a background
                        in Artificial Intelligence and web development —
                        based in Perth, Australia.
                    </p>

                    <div className="hero-actions">
                        <a href="#work" className="hero-button primary-button">
                            Explore My Work
                            <ArrowRight size={16} />
                        </a>

                        <a
                            href="/documents/Malaika-Noor-CV.pdf"
                            className="hero-button secondary-button"
                            download
                        >
                            Download CV
                            <Download size={15} />
                        </a>
                    </div>

                </div>
            </div>

            <div className="hero-seal" aria-hidden="true">
                <svg viewBox="0 0 160 160">
                    <defs>
                        <path
                            id="seal-top"
                            d="M 27,80 A 53,53 0 0,1 133,80"
                        />
                        <path
                            id="seal-bottom"
                            d="M 22,80 A 58,58 0 0,0 138,80"
                        />
                    </defs>

                    <circle cx="80" cy="80" r="75" className="seal-ring" />
                    <circle cx="80" cy="80" r="43" className="seal-ring" />

                    <text className="seal-text">
                        <textPath
                            href="#seal-top"
                            startOffset="50%"
                            textAnchor="middle"
                        >
                            TECHNOLOGY · PURPOSE
                        </textPath>
                    </text>

                    <text className="seal-text">
                        <textPath
                            href="#seal-bottom"
                            startOffset="50%"
                            textAnchor="middle"
                        >
                            DESIGN · INNOVATION
                        </textPath>
                    </text>

                    <text x="80" y="98" className="seal-centre">
                        ✧
                    </text>

                    <text x="19" y="84" className="seal-detail">✦</text>
                    <text x="141" y="84" className="seal-detail">✦</text>
                </svg>
            </div>

      <div className="hero-location">
        Perth, Australia
        <span />
      </div>

    </section>
  );
}

export default Hero;
