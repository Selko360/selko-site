import { IBM_Plex_Serif, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const plexSerif = IBM_Plex_Serif({
  subsets: ['latin'],
  variable: '--font-plex-serif',
  style: ['normal', 'italic'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-plex-sans',
  weight: ['400', '500', '600'],
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-plex-mono',
  weight: ['400', '500'],
  display: 'swap',
});

const SITE_URL = 'https://selko360.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...(process.env.VERCEL_ENV === 'preview' ? {robots:{index:false,follow:false}} : {}),
  title: {
    default: 'Employee Expiration & Compliance Tracking Software | Selko360',
    template: '%s | Selko',
  },
  description:
    'Track employee licenses, certifications, documents and renewal deadlines with Selko360. Automated reminders, continuing education tracking and free admin-only accounts.',
  
  openGraph: {
    title: 'Employee Expiration & Compliance Tracking Software | Selko360',
    description:
      'Built by employers to simplify workforce documentation, credential tracking and continuing education.',
    url: SITE_URL,
    siteName: 'Selko360',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Employee Expiration & Compliance Tracking Software | Selko360',
    description:
      'Built by employers to simplify workforce documentation, credential tracking and continuing education.',
  },

};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Selko, LLC',
  url: SITE_URL,
  description:
    'Selko, LLC develops workforce management and credential tracking software.',
  brand: {
    '@type': 'Brand',
    name: 'Selko',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plexSerif.variable} ${plexSans.variable} ${plexMono.variable}`}>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
