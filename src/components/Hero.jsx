import React from 'react';
import { Check } from 'lucide-react';
import content from '../data/content.json';
import ConsultationForm from './ConsultationForm';

const defaultHeadline = {
  part1: 'Smart interiors for',
  part2: 'homes & spaces —',
  highlight: 'fixed price, zero',
  highlightYellow: 'hidden costs.',
};

const defaultSubtitles = [
  'Get a free 3D design concept & itemized quote before you spend a rupee.',
  'For 1–4 BHK homes, villas, cafes, clinics & shops across MP — backed by a 5-year warranty.',
];

export default function Hero() {
  const hero = content?.hero || {};
  const headline = hero?.headline || defaultHeadline;
  const subtitles = hero?.subtitles || defaultSubtitles;
  const highlights = hero?.highlights || [];

  return (
    <section className="liv-hero" id="quote-form">
      <div className="liv-hero-container">
        {/* Left Column: Headlines */}
        <div className="liv-hero-left">
          {hero.badge && <div className="liv-hero-badge">{hero.badge}</div>}

          <h1 className="liv-headline">
            {headline.part1}
            <br />
            {headline.part2}{' '}
            <span className="liv-highlight-yellow">
              {headline.highlight}
              <br />
              {headline.highlightYellow}
            </span>
          </h1>

          <div className="liv-subtitles">
            {subtitles.map((sub, idx) => (
              <p key={idx}>{sub}</p>
            ))}
          </div>

          {highlights.length > 0 && (
            <ul className="liv-hero-highlights">
              {highlights.map((item, idx) => (
                <li key={idx}>
                  <Check size={14} strokeWidth={3} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right Column: Reusable Consultation Form */}
        <div className="liv-hero-right">
          <ConsultationForm />
        </div>
      </div>
    </section>
  );
}
