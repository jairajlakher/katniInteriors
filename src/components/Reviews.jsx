import React from 'react';
import content from '../data/content.json';

export default function Reviews() {
  const { reviewsSection } = content;

  return (
    <section id="reviews" className="review">
      <div>
        <p className="eyebrow">{reviewsSection.eyebrow}</p>
        <h2>
          {reviewsSection.titlePrefix}
          <em>{reviewsSection.titleHighlight}</em>
          {reviewsSection.titleSuffix}
        </h2>
        <p>{reviewsSection.quote}</p>
        <b>{reviewsSection.author}</b>
        <div className="stars">{reviewsSection.stars}</div>
      </div>
    </section>
  );
}
