import {
  ArrowRight,
  ArrowUpRight,
  Monitor,
} from 'lucide-react';

import { projects } from '../data/projects';
import '../styles/SelectedWork.css';

export default function SelectedWork() {
  return (
    <section className="selected-work" id="work">
      <div className="work-inner">

        {/* Section heading */}

        <div className="work-header">
          <div className="work-heading">
            <h2>Selected Work</h2>

            <span
              className="work-heading-line"
              aria-hidden="true"
            >
              ✦
            </span>
          </div>

          <button
            className="work-view-all"
            type="button"
            disabled
          >
            View All Projects
            <ArrowRight size={15} strokeWidth={1.5} />
          </button>
        </div>

        {/* Project cards */}

        <div className="work-grid">
          {projects.map((project) => (
            <article
              className="project-card"
              key={project.id}
            >

              {/* Project photograph */}

              <div className="project-image">
                <div className="project-placeholder">
                  <Monitor
                    size={36}
                    strokeWidth={1}
                    aria-hidden="true"
                  />
                  <span>{project.title}</span>
                </div>

                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display =
                      'none';
                  }}
                />
              </div>

              {/* Project identity */}

              <div className="project-heading">
                <span className="project-number">
                  {project.id}
                </span>

                <div className="project-identity">
                  <h3>{project.title}</h3>

                  <p className="project-role">
                    {project.role}
                  </p>

                  {project.organisation && (
                    <p className="project-organisation">
                      {project.organisation}
                    </p>
                  )}

                  <p className="project-date">
                    {project.date}
                  </p>
                </div>

                <button
                  type="button"
                  className="project-link"
                  aria-label={`View ${project.title}`}
                  disabled
                >
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.4}
                  />
                </button>
              </div>

              {/* Project description */}

              <p className="project-description">
                {project.description}
              </p>

              {/* Technologies */}

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span
                    className="project-tag"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}