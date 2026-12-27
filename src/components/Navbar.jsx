'use client';

import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import content from '../data/content.json';

export default function Navbar({ onOpenQuote }) {
  const [menu, setMenu] = useState(false);

  return (
    <header>
      <div className="nav">
        <a href="#quote-form" className="brand">
          <span>{content.brand.name}</span>
          <small>{content.brand.tagline}</small>
        </a>
        <nav className={menu ? 'open' : ''}>
          {content.navigation.links.map((link, idx) => (
            <a key={idx} href={link.href} onClick={() => setMenu(false)}>
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="quote mobile-nav-cta"
            onClick={() => {
              setMenu(false);
              onOpenQuote();
            }}
          >
            {content.navigation.ctaButton} <ArrowRight size={16} />
          </button>
        </nav>
        <button type="button" className="quote" onClick={onOpenQuote}>
          {content.navigation.ctaButton} <ArrowRight size={16} />
        </button>
        <button
          type="button"
          className="hamb"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle navigation menu"
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
