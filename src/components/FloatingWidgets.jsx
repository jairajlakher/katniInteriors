'use client';

import React from 'react';
import { MessageCircle, MessageSquare } from 'lucide-react';
import content from '../data/content.json';

export default function FloatingWidgets({ onOpenQuote }) {
  const floatingWidgets = content?.floatingWidgets || {
    whatsAppPhone: '+919000000000',
    whatsAppMessage:
      'Hi Archiage Interiors, I saw your page and would like a free interior cost estimate.',
    chatTooltip: 'Need a quick cost estimate?',
  };

  const openWhatsApp = () => {
    const phone = (floatingWidgets.whatsAppPhone || '+919000000000').replace(
      /\D/g,
      ''
    );
    const msg =
      floatingWidgets.whatsAppMessage ||
      'Hi Archiage Interiors, I would like a free interior cost estimate.';
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <div
        className="floating-whatsapp"
        onClick={openWhatsApp}
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openWhatsApp();
          }
        }}
      >
        <MessageCircle size={24} />
      </div>

      <div className="floating-chat-container">
        <div
          className="floating-chat-bubble"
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
          <span>
            {floatingWidgets.chatTooltip || 'Need a quick cost estimate?'}
          </span>
        </div>
        <button
          type="button"
          className="floating-chat-btn"
          onClick={onOpenQuote}
          aria-label="Get a free quote"
        >
          <MessageSquare size={22} />
        </button>
      </div>
    </>
  );
}
