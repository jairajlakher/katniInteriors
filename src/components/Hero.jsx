import React from 'react';
import content from '../data/content.json';
import ConsultationForm from './ConsultationForm';

const defaultHeadline = {
  part1: 'Transform your home with',
  part2: 'interiors',
  highlight: 'tailored to your',
  highlightYellow: 'budget & style',
};

const defaultSubtitles = [
  'Personalized End-to-End Design With 10-Year Assured Warranty.',
  'Crafted With Passion For 10,000+ Happy Homeowners',
];

export default function Hero() {
  const hero = content?.hero || {};
  const headline = hero?.headline || defaultHeadline;
  const subtitles = hero?.subtitles || defaultSubtitles;

  return (
    <section className="liv-hero">
      <div className="liv-hero-container">
        {/* Left Column: Headlines */}
        <div className="liv-hero-left">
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
        </div>

        {/* Right Column: Reusable Consultation Form */}
        <div className="liv-hero-right">
          <ConsultationForm />
        </div>
      </div>
    </section>
  );
}
