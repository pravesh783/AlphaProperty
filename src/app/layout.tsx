import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SITE } from '@/lib/site';
import './globals.css';

const inter = localFont({
  src: './fonts/inter-400-700.woff2',
  weight: '400 700',
  variable: '--font-inter',
  display: 'swap'
});

const fraunces = localFont({
  src: './fonts/fraunces-500-700.woff2',
  weight: '500 700',
  variable: '--font-fraunces',
  display: 'swap'
});

const ibmPlexMono = localFont({
  src: [
    { path: './fonts/ibm-plex-mono-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/ibm-plex-mono-500.woff2', weight: '500', style: 'normal' }
  ],
  variable: '--font-mono',
  display: 'swap'
});

export const viewport: Viewport = {
  themeColor: '#0A1826',
  width: 'device-width',
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Property Haven Greater Noida | Retail Shops & Luxury Studios',
    template: '%s | Property Haven, Greater Noida'
  },
  description:
    'Explore Property Haven in Alpha 2, Greater Noida, featuring high-street retail shops, a dedicated food court floor, and luxury studio apartments. View floor plans, pricing, and book a site visit.',
  robots: {
    index: true,
    follow: true
  },
  alternates: {
    canonical: '/'
  },
  icons: {
    icon: '/images/favicon.svg'
  },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: 'Property Haven, Alpha 2 Greater Noida | Retail Shops, Food Court & Luxury Studios',
    description:
      'High-street retail shops, a dedicated food court floor, and luxury studios at one address in Alpha 2, Greater Noida. Enquire for pricing and floor plans.',
    url: SITE.url,
    images: [
      {
        url: '/images/og-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Property Haven commercial retail shops and luxury studio apartments'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Property Haven Greater Noida | Retail Shops, Food Court & Studio Apartments',
    description:
      'Explore retail shops, food court spaces, and studio apartments at Property Haven, Alpha 2, Greater Noida. Enquire for current availability and floor plans.',
    images: ['/images/og-banner.jpg']
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${ibmPlexMono.variable}`}>
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5VJD7XGP" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());"
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
