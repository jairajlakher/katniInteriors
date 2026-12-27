import React from 'react';
import Link from 'next/link';
import { Phone, MapPin } from 'lucide-react';
import content from '../data/content.json';

export default function Footer() {
  const { brand, footer } = content;
  const telHref = `tel:${(footer.contact.phone || '').replace(/\s+/g, '')}`;

  return (
    <footer>
      <div className="brand-col">
        <div className="brand">
          <span>{brand.name}</span>
          <small>{brand.tagline}</small>
        </div>
        {brand.summary && <p className="footer-summary">{brand.summary}</p>}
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
        {footer.company.links.map((link, idx) =>
          link.href.startsWith('/') ? (
            <Link key={idx} href={link.href}>
              {link.label}
            </Link>
          ) : (
            <a key={idx} href={link.href}>
              {link.label}
            </a>
          )
        )}
      </div>
      <div>
        <b>{footer.contact.title}</b>
        <a href={telHref} className="footer-contact-link">
          <Phone size={14} /> {footer.contact.phone}
        </a>
        <p>
          <MapPin size={14} /> {footer.contact.locations}
        </p>
      </div>
    </footer>
  );
}
