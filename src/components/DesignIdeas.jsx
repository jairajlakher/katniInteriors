import React from 'react';
import { ArrowRight } from 'lucide-react';
import content from '../data/content.json';

export default function DesignIdeas() {
  const { designIdeasSection } = content;

  return (
    <section id="ideas" className="section warm">
      <div className="heading row">
        <div>
          <p className="eyebrow">{designIdeasSection.eyebrow}</p>
          <h2>{designIdeasSection.title}</h2>
        </div>
        <a href={designIdeasSection.linkHref}>
          {designIdeasSection.linkText} <ArrowRight size={16} />
        </a>
      </div>
      <div className="room-grid">
        {designIdeasSection.rooms.map((room, idx) => (
          <article className="room" key={room.name || idx}>
            <img src={room.image} alt={room.name} />
            <div>
              <b>{room.name}</b>
              <span>
                Explore designs <ArrowRight size={15} />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
