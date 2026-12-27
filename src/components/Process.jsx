import React from 'react';
import { Check } from 'lucide-react';
import content from '../data/content.json';

export default function Process() {
  const { processSection } = content;

  return (
    <section id="process" className="section">
      <div className="heading">
        <p className="eyebrow">{processSection.eyebrow}</p>
        <h2>{processSection.title}</h2>
        {processSection.subtitle && <p>{processSection.subtitle}</p>}
      </div>

      <div className="steps">
        {processSection.steps.map((x, idx) => (
          <div className="step" key={idx}>
            <div className="step-meta">
              <span>{x.step}</span>
              {x.timeline && <em className="step-timeline">{x.timeline}</em>}
            </div>
            <h3>{x.title}</h3>
            <p>{x.description}</p>
            {x.points && x.points.length > 0 && (
              <ul className="step-points">
                {x.points.map((pt, i) => (
                  <li key={i}>
                    <Check size={13} strokeWidth={2.8} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
