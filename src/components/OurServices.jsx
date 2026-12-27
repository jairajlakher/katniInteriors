import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import content from '../data/content.json';

export default function OurServices({ onOpenQuote }) {
  const ourCard = content?.servicesSection?.ourServicesCard;
  if (!ourCard) return null;

  return (
    <section id="our-services" className="our-services-band">
      <div className="our-services-split">
        <div className="our-services-card">
          <div className="our-services-head">
            <ShieldCheck size={20} strokeWidth={1.6} />
            <h3>{ourCard.title}</h3>
          </div>
          <ul className="our-services-list">
            {ourCard.items.map((item, idx) => (
              <li key={idx}>
                <span className="our-services-dot" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="our-services-aside">
          <p className="eyebrow">{ourCard.sideEyebrow}</p>
          <h3>{ourCard.sideTitle}</h3>
          <p>{ourCard.sideText}</p>
          <button type="button" className="primary" onClick={onOpenQuote}>
            {ourCard.sideCta} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
