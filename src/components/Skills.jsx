import {
  CodeXml,
  Database,
  PenTool,
  Settings,
} from 'lucide-react';

import { skillCategories } from '../data/skills';
import '../styles/Skills.css';

const categoryIcons = {
  development: CodeXml,
  'ai-data': Database,
  'product-delivery': PenTool,
  'tools-infrastructure': Settings,
};

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-inner">

        {/* Section heading */}

        <div className="skills-header">
          <h2>Skills & Tools</h2>

          <span
            className="skills-heading-line"
            aria-hidden="true"
          >
            ✦
          </span>
        </div>

        {/* Skill categories */}

        <div className="skills-grid">
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.id];

            return (
              <article
                className="skill-category"
                key={category.id}
              >

                {/* Category heading */}

                <div className="skill-category-heading">
                  <div className="skill-category-icon">
                    <Icon
                      size={20}
                      strokeWidth={1.3}
                      aria-hidden="true"
                    />
                  </div>

                  <h3>{category.title}</h3>
                </div>

                {/* Individual skills */}

                <ul className="skill-list">
                  {category.skills.map((skill) => (
                    <li
                      className="skill-item"
                      key={skill}
                    >
                      <span
                        className="skill-sparkle"
                        aria-hidden="true"
                      >
                        ✧
                      </span>

                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}