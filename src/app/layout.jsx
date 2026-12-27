import { DM_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-dm-sans',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-playfair-display',
});

export const metadata = {
  title: 'Archiage Interiors — Free 3D Concept & Fixed-Price Interior Estimate',
  description:
    'Get a free 3D interior design concept & itemized quote for 1–4 BHK homes, villas, cafes, clinics & shops across Indore, Bhopal, Sagar, Vidisha & Chhatarpur. 5-year warranty.',
  openGraph: {
    title: 'Archiage Interiors — Fixed-Price Home & Commercial Interiors in MP',
    description:
      'Get a free 3D concept & itemized quote before you spend a rupee. Serving Indore, Bhopal, Sagar, Vidisha & Chhatarpur.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Archiage Interiors',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfairDisplay.variable}`}>
      <body>{children}</body>
    </html>
  );
}
