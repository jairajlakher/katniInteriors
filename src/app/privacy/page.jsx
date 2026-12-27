import Link from 'next/link';
import content from '@/data/content.json';
import { getContactPhone } from '@/lib/contact';

export const metadata = {
  title: 'Privacy Policy — Archiage Interiors',
  description:
    'How Archiage Interiors collects, uses, and protects your consultation inquiry details.',
};

export default function PrivacyPage() {
  const phone = getContactPhone();
  const locations = content.footer.contact.locations;

  return (
    <main className="legal-page">
      <div className="legal-container">
        <Link href="/" className="legal-back">
          ← Back to Home
        </Link>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: December 2026</p>

        <section>
          <h2>1. Information We Collect</h2>
          <p>
            When you submit our free consultation form or contact us on
            WhatsApp, we collect the details you provide: your name, phone
            number, city, property or space type, and estimated budget range.
          </p>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <p>
            We use your contact details solely to respond to your interior
            design inquiry, prepare a ballpark estimate, schedule a site visit
            or consultation, and send project updates if you opt in on WhatsApp.
            We do not sell or rent your personal information to third parties.
          </p>
        </section>

        <section>
          <h2>3. Third-Party Platforms & Advertising</h2>
          <p>
            We may run advertisements on platforms such as Facebook and
            Instagram (Meta). When you interact with our ads or website,
            standard analytics or advertising tools (if enabled) may process
            basic visit events in accordance with those platforms&apos; privacy
            policies.
          </p>
        </section>

        <section>
          <h2>4. Contact & Removal Requests</h2>
          <p>
            To update or delete your inquiry details, or to opt out of WhatsApp
            follow-ups, contact us at <strong>{phone}</strong> ({locations}).
          </p>
        </section>
      </div>
    </main>
  );
}
