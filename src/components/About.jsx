import { ArrowRight } from 'lucide-react';
import '../styles/About.css';

const profileHighlights = [
  'Software Engineering Graduate',
  'Master of Artificial Intelligence',
  'Founder of Noorline Studio',
  'Front-End & Full-Stack Developer',
  'Application Developer',
  'Technology Consulting',
  'Based in Perth, Australia',
];

function About() {
  return (
    <section className="about" id="about">
      <div className="about-inner">

        {/* Personal introduction */}

        <div className="about-content">
          <div className="about-eyebrow">
            <span>About Me</span>
            <span className="about-eyebrow-line" />
            <span className="about-sparkle">✦</span>
          </div>

          <h2 className="about-title">
            I like figuring out
            <br />
            what we're <em>actually</em>
            <br />
            trying to solve.
          </h2>

          <div className="about-description">
            <p>
              I'm a Software Engineering graduate from Curtin
              University with a background in Artificial Intelligence.
            </p>

            <p>
              I work across front-end and full-stack development,
              but the part I enjoy most happens before the code —
              understanding what people actually need and turning
              that into something meaningful.
            </p>

            <p>
              I've taken that approach across client projects,
              AI research and university work, combining technical
              problem-solving with thoughtful design and
              client-focused communication.
            </p>
          </div>

          <a href="#experience" className="about-button">
            More About Me
            <ArrowRight size={15} />
          </a>
        </div>

        {/* Editorial photography */}

        <div className="about-visual">
          <div className="about-image-frame">
            <img
              src="/images/about.jpg"
              alt="Editorial workspace with hands typing on a laptop"
              className="about-image"
              loading="lazy"
            />
          </div>

          {/* Decorative botanical illustration */}

          <svg
            className="about-botanical"
            viewBox="0 0 160 260"
            fill="none"
            aria-hidden="true"
          >
            <g
              stroke="currentColor"
              strokeWidth="0.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M78 255 Q42 160 86 35" />
              <path d="M66 211 Q110 175 125 120" />
              <path d="M61 175 Q28 130 20 85" />
              <path d="M74 110 Q110 80 115 40" />

              <path d="M86 35 Q64 18 83 2 Q104 20 86 35Z" />
              <path d="M115 40 Q105 15 135 12 Q139 33 115 40Z" />
              <path d="M20 85 Q0 65 8 45 Q32 57 20 85Z" />
              <path d="M125 120 Q115 92 145 83 Q150 110 125 120Z" />
              <path d="M66 211 Q95 186 112 206 Q93 225 66 211Z" />
              <path d="M61 175 Q23 177 18 151 Q44 146 61 175Z" />
              <path d="M72 120 Q39 113 43 88 Q68 93 72 120Z" />
              <path d="M80 79 Q105 58 124 70 Q108 92 80 79Z" />
              <path d="M67 232 Q34 232 28 209 Q53 203 67 232Z" />
            </g>
          </svg>
        </div>

        {/* Professional profile card */}

        <aside className="about-profile">
          <div className="about-signature">
            Malaika Noor
          </div>

          <div className="about-profile-divider" />

          <ul className="about-highlights">
            {profileHighlights.map((highlight) => (
              <li key={highlight}>
                <span aria-hidden="true">✦</span>
                <p>{highlight}</p>
              </li>
            ))}
          </ul>
        </aside>

      </div>
    </section>
  );
}

export default About;