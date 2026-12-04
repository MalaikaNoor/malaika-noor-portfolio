import {
  Users,
  GraduationCap,
  Laptop,
  MapPin,
} from 'lucide-react';

import '../styles/Highlights.css';

const highlights = [
  {
    icon: Users,
    value: '7',
    label: 'Team Members Led',
    detail: '(CCDM Project)',
  },
  {
    icon: GraduationCap,
    value: '92%',
    label: 'Explainable Approaches',
    detail: 'to Machine Learning',
  },
  {
    icon: Laptop,
    value: '2026',
    label: 'Noorline Studio',
    detail: 'Founded',
  },
  {
    icon: MapPin,
    value: 'Perth, Australia',
    label: 'Based',
    detail: '',
  },
];

export default function Highlights() {
  return (
    <section
      className="highlights"
      aria-label="Professional highlights"
    >
      <div className="highlights-inner">
        {highlights.map((item) => {
          const Icon = item.icon;

          return (
            <div
              className="highlight-item"
              key={item.value}
            >
              <Icon
                className="highlight-icon"
                size={28}
                strokeWidth={1.2}
                aria-hidden="true"
              />

              <h3 className="highlight-value">
                {item.value}
              </h3>

              <p className="highlight-label">
                {item.label}
              </p>

              {item.detail && (
                <p className="highlight-detail">
                  {item.detail}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}