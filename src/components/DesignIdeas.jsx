import React from 'react';
import { ArrowRight } from 'lucide-react';
import content from '../data/content.json';

export default function DesignIdeas({ onOpenQuote }) {
  const { designIdeasSection } = content;

  return (
    <section id="ideas" className="section warm">
      <div className="heading row">
        <div>
          <p className="eyebrow">{designIdeasSection.eyebrow}</p>
          <h2>{designIdeasSection.title}</h2>
        </div>
        <button
          type="button"
          className="card-cta-btn"
          onClick={onOpenQuote}
        >
          {designIdeasSection.linkText} <ArrowRight size={16} />
        </button>
      </div>
      <div className="room-grid">
        {designIdeasSection.rooms.map((room, idx) => (
          <article
            className="room room-clickable"
            key={room.name || idx}
            onClick={onOpenQuote}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenQuote?.();
              }
            }}
          >
            <img src={room.image} alt={room.name} />
            <div>
              <b>{room.name}</b>
              <span>
                {designIdeasSection.cardCta || 'Get cost for this'}{' '}
                <ArrowRight size={15} />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
