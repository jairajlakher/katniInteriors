import React from 'react';
import { ArrowRight } from 'lucide-react';
import content from '../data/content.json';

export default function CtaBanner({ onOpenQuote }) {
  const { ctaSection } = content;

  return (
    <section className="cta">
      <div>
        <p className="eyebrow">{ctaSection.eyebrow}</p>
        <h2>
          {ctaSection.titleLine1}
          <br />
          {ctaSection.titleLine2}
        </h2>
        <button className="primary light" onClick={onOpenQuote}>
          {ctaSection.buttonText} <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
