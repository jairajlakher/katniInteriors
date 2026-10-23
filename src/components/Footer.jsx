import React from 'react';
import { Phone, MapPin } from 'lucide-react';
import content from '../data/content.json';

export default function Footer() {
  const { brand, footer } = content;

  return (
    <footer>
      <div className="brand">
        <span>{brand.name}</span>
        <small>{brand.tagline}</small>
      </div>
      <div>
        <b>{footer.explore.title}</b>
        {footer.explore.links.map((link, idx) => (
          <a key={idx} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
      <div>
        <b>{footer.company.title}</b>
        {footer.company.links.map((link, idx) => (
          <a key={idx} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
      <div>
        <b>{footer.contact.title}</b>
        <p>
          <Phone size={14} /> {footer.contact.phone}
        </p>
        <p>
          <MapPin size={14} /> {footer.contact.locations}
        </p>
      </div>
    </footer>
  );
}
