import {
  ShoppingBag,
  UsersRound,
  Laptop,
  Sparkles,
  BriefcaseBusiness,
  GraduationCap,
  ArrowRight,
  HeartPulse,
} from 'lucide-react';

import {
  experiences,
  education,
} from '../data/experience';

import '../styles/Experience.css';

const experienceIcons = {
  retail: ShoppingBag,
  leadership: UsersRound,
  development: Laptop,
  healthcare: HeartPulse,
  founder: Sparkles,
  consulting: BriefcaseBusiness,
};

export default function Experience() {
  return (
    <section
      className="experience-section"
      id="experience"
    >
      <div className="experience-inner">

        {/* Section heading */}

        <div className="experience-header">
          <div className="experience-heading">
            <h2>Experience Journey</h2>

            <span
              className="experience-heading-line"
              aria-hidden="true"
            >
              ✦
            </span>
          </div>

          <span className="experience-header-label">
            Professional & Academic
          </span>
        </div>

        {/* Professional timeline */}

        <div className="experience-timeline">

          {/* Decorative connecting line */}

          <svg
            className="experience-connector"
            viewBox="0 0 1200 80"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="
                M 0 40
                Q 60 10 120 40
                T 240 40
                T 360 40
                T 480 40
                T 600 40
                T 720 40
                T 840 40
                T 960 40
                T 1080 40
                T 1200 40
              "
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {experiences.map((experience) => {
            const Icon =
              experienceIcons[experience.icon];

            return (
              <article
                className={`experience-item ${
                  experience.current
                    ? 'experience-current'
                    : ''
                }`}
                key={experience.id}
              >

                {/* Timeline icon */}

                <div className="experience-icon-wrap">
                  <div className="experience-icon">
                    <Icon
                      size={23}
                      strokeWidth={1.3}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Experience details */}

                <div className="experience-details">
                  <p className="experience-date">
                    {experience.date}
                  </p>

                  <h3>{experience.title}</h3>

                  <p className="experience-company">
                    {experience.company}
                  </p>

                  <p className="experience-description">
                    {experience.description}
                  </p>
                </div>

              </article>
            );
          })}
        </div>

        {/* Academic journey */}

        <div className="education-journey">

          {education.map((degree, index) => (
            <div
              className="education-step"
              key={degree.id}
            >
              {index > 0 && (
                <div
                  className="education-connector"
                  aria-hidden="true"
                >
                  <ArrowRight
                    size={17}
                    strokeWidth={1.2}
                  />
                </div>
              )}

              <article className="education-item">

                <div className="education-icon">
                  <GraduationCap
                    size={25}
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />
                </div>

                <div className="education-details">
                  <p className="education-date">
                    {degree.date}
                  </p>

                  <h3>
                    {degree.title}

                    {degree.specialisation && (
                      <span>
                        {' '}
                        ({degree.specialisation})
                      </span>
                    )}
                  </h3>

                  <p className="education-university">
                    {degree.university}
                  </p>
                </div>

              </article>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}