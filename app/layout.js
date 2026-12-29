import './globals.css';

const SITE_URL = 'https://selko360.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...(process.env.VERCEL_ENV === 'preview' ? {robots:{index:false,follow:false}} : {}),
  title: {
    default: 'Employee Expiration & Compliance Tracking Software | Selko360',
    template: '%s | Selko',
  },
  description:
    'Track employee licenses, certifications, documents and renewal deadlines with Selko360. Explore Selko Connect and request early access.',
  
  openGraph: {
    title: 'Employee Expiration & Compliance Tracking Software | Selko360',
    description:
      'See upcoming renewals, missing documents and employee credentials across locations. Explore Selko Connect and request early access.',
    url: SITE_URL,
    siteName: 'Selko360',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Employee Expiration & Compliance Tracking Software | Selko360',
    description:
      'See upcoming renewals, missing documents and employee credentials across locations. Explore Selko Connect and request early access.',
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
    <html lang="en" style={{"--font-plex-sans":"system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif","--font-plex-serif":"Georgia, serif","--font-plex-mono":"ui-monospace, Consolas, monospace"}}>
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
