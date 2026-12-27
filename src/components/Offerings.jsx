import React from 'react';
import { ShieldCheck, Sparkles, Wallet, Check, ArrowRight } from 'lucide-react';
import content from '../data/content.json';

const iconMap = {
  ShieldCheck,
  Sparkles,
  Wallet,
};

export default function Offerings({ onOpenQuote }) {
  const offerings = content?.offeringsSection;
  if (!offerings) return null;

  return (
    <section className="offerings-section" id="offerings">
      <div className="offerings-container">
        {/* Section Header */}
        <div className="offerings-header">
          <div className="offerings-header-text">
            <p className="eyebrow">{offerings.eyebrow || 'WHY ARCHIAGE INTERIORS'}</p>
            <h2 className="offerings-title">{offerings.title || 'Our Interior Promises'}</h2>
            <p className="offerings-subtitle">{offerings.subtitle}</p>
          </div>
          <button
            type="button"
            className="offerings-cta-btn"
            onClick={onOpenQuote}
          >
            {offerings.ctaButton || 'GET FREE QUOTE'} <ArrowRight size={16} />
          </button>
        </div>

        {/* 3 Elevated Benefit Cards */}
        <div className="offerings-grid">
          {offerings.cards.map((card) => {
            const IconComp = iconMap[card.icon] || ShieldCheck;
            return (
              <div className="offering-card" key={card.id}>
                <div className="offering-card-top">
                  <div
                    className="offering-icon-wrap"
                    style={{
                      backgroundColor: `${card.color}15`,
                      color: card.color,
                    }}
                  >
                    <IconComp size={22} />
                  </div>
                  <span
                    className="offering-badge"
                    style={{
                      color: card.color,
                      backgroundColor: `${card.color}12`,
                      borderColor: `${card.color}25`,
                    }}
                  >
                    {card.badge}
                  </span>
                </div>

                <h3 className="offering-card-title">{card.title}</h3>

                <div className="offering-items-list">
                  {card.items.map((item, idx) => (
                    <div className="offering-item" key={idx}>
                      <div
                        className="offering-check-icon"
                        style={{ color: card.color }}
                      >
                        <Check size={14} strokeWidth={2.8} />
                      </div>
                      <div className="offering-item-content">
                        <strong className="offering-item-title">
                          {item.title}
                        </strong>
                        <p className="offering-item-desc">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
