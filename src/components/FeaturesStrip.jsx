import React from 'react';
import { renderIcon } from './icons';
import content from '../data/content.json';

export default function FeaturesStrip() {
  return (
    <section className="strip">
      {content.featuresStrip.map((item, idx) => (
        <div key={idx}>
          {renderIcon(item.icon)}
          <b>{item.title}</b>
          <span>{item.subtitle}</span>
        </div>
      ))}
    </section>
  );
}
