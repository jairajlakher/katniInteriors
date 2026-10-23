import React, { useState } from 'react';
import { MessageCircle, MessageSquare } from 'lucide-react';
import content from '../data/content.json';

export default function FloatingWidgets({ onOpenQuote }) {
  const floatingWidgets = content?.floatingWidgets || {
    whatsAppPhone: '+919000000000',
    chatTooltip: "We're online. How may I assist you?",
  };

  const [showBubble, setShowBubble] = useState(true);

  const openWhatsApp = () => {
    const phone = (floatingWidgets.whatsAppPhone || '+919000000000').replace(/\D/g, '');
    window.open(
      `https://wa.me/${phone}?text=Hi%20ORA%20Interiors,%20I'm%20interested%20in%20a%20home%20interior%20consultation.`,
      '_blank'
    );
  };

  return (
    <>
      {/* Right Edge WhatsApp Icon from screenshot */}
      <div
        className="floating-whatsapp"
        onClick={openWhatsApp}
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </div>

      {/* Bottom Right Live Chat Widget from screenshot */}
      <div className="floating-chat-container">
        {showBubble && (
          <div className="floating-chat-bubble" onClick={onOpenQuote}>
            <span>{floatingWidgets.chatTooltip || "We're online. How may I assist you?"}</span>
          </div>
        )}
        <button
          type="button"
          className="floating-chat-btn"
          onClick={onOpenQuote}
          aria-label="Open chat assistance"
        >
          <MessageSquare size={22} />
        </button>
      </div>
    </>
  );
}
