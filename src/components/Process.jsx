import React from 'react';
import content from '../data/content.json';

export default function Process() {
  const { processSection } = content;

  return (
    <section id="process" className="section">
      <div className="heading">
        <p className="eyebrow">{processSection.eyebrow}</p>
        <h2>{processSection.title}</h2>
      </div>
      <div className="steps">
        {processSection.steps.map((x, idx) => (
          <div className="step" key={idx}>
            <span>{x.step}</span>
            <h3>{x.title}</h3>
            <p>{x.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
