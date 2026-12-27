import React from 'react';
import { ArrowRight } from 'lucide-react';
import { renderIcon } from './icons';
import content from '../data/content.json';

function ServiceCard({ icon, title, text, ctaLabel, onOpenQuote }) {
  return (
    <div className="service">
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
      <button type="button" className="card-cta-btn" onClick={onOpenQuote}>
        {ctaLabel} <ArrowRight size={15} />
      </button>
    </div>
  );
}

export default function Services({ onOpenQuote }) {
  const { servicesSection } = content;

  return (
    <section id="services" className="section">
      <div className="heading">
        <p className="eyebrow">{servicesSection.eyebrow}</p>
        <h2>{servicesSection.title}</h2>
        <p>{servicesSection.description}</p>
      </div>
      <div className="service-grid">
        {servicesSection.services.map((item, idx) => (
          <ServiceCard
            key={idx}
            icon={renderIcon(item.icon)}
            title={item.title}
            text={item.text}
            ctaLabel={servicesSection.cardCta || 'Get estimate'}
            onOpenQuote={onOpenQuote}
          />
        ))}
      </div>
    </section>
  );
}
