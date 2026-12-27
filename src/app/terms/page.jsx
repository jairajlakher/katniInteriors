import Link from 'next/link';
import content from '@/data/content.json';
import { getContactPhone } from '@/lib/contact';

export const metadata = {
  title: 'Terms & Conditions — Archiage Interiors',
  description:
    'Terms governing consultation requests, estimates, and interior design services by Archiage Interiors.',
};

export default function TermsPage() {
  const phone = getContactPhone();
  const locations = content.footer.contact.locations;

  return (
    <main className="legal-page">
      <div className="legal-container">
        <Link href="/" className="legal-back">
          ← Back to Home
        </Link>
        <h1>Terms &amp; Conditions</h1>
        <p className="legal-updated">Last updated: December 2026</p>

        <section>
          <h2>1. Consultation &amp; Estimates</h2>
          <p>
            Submitting a form on this website requests a free consultation and
            preliminary estimate. Ballpark quotes depend on site measurements,
            material choices, and finalized drawings; final pricing is confirmed
            in a written Bill of Quantities (BOQ) before execution begins.
          </p>
        </section>

        <section>
          <h2>2. Timelines &amp; Warranty</h2>
          <p>
            Project handover timelines and the 5-year modular warranty (covering
            eligible factory-made woodwork and hardware) apply strictly as
            specified in your signed project agreement.
          </p>
        </section>

        <section>
          <h2>3. Visuals &amp; Design References</h2>
          <p>
            Images shown on this website are for inspiration and reference
            purposes. Final colors, textures, laminates, and finishes are
            selected from approved physical samples prior to production.
          </p>
        </section>

        <section>
          <h2>4. Contact</h2>
          <p>
            For questions about these terms, reach Archiage Interiors at{' '}
            <strong>{phone}</strong> ({locations}).
          </p>
        </section>
      </div>
    </main>
  );
}
