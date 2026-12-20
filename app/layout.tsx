import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import './globals.css';
import { Header } from '@/components/Chrome';
import Parallax from '@/components/Parallax';
import BackToTop from '@/components/BackToTop';
import { Fraunces, Inter } from 'next/font/google';
import { OG_IMAGE, SITE, SITE_NAME } from '@/lib/seo';

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});
const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const viewport: Viewport = { themeColor: '#1d2735' };

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'BudgetTripGuide: Budget Trip Cost Per Day, India and Abroad',
    template: '%s | BudgetTripGuide',
  },
  description:
    'Know the cost before you go. Budget trip cost per day for 28 cities in India and abroad, with day plans, stay links, currency rates, solo tips and scam alerts.',
  applicationName: SITE_NAME,
  authors: [{ name: 'Yallah Habibi', url: 'https://yallahhabibi.is-a.dev/' }],
  creator: 'Yallah Habibi',
  publisher: SITE_NAME,
  category: 'travel',
  keywords: [
    'budget travel', 'trip cost per day', 'budget itinerary',
    'cheap travel India', 'international budget trip', 'solo travel tips',
    'hidden gem places', 'hostel budget', 'currency converter',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'BudgetTripGuide: Know the cost before you go',
    description: '28 cities priced per day. Day plans, stay, currency, solo tips.',
    url: SITE,
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Bali, Indonesia' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BudgetTripGuide: Know the cost before you go',
    description: '28 cities priced per day. Day plans, stay, currency, solo tips.',
    images: [OG_IMAGE],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'BudgetTripGuide', statusBarStyle: 'default' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Header />
        <Parallax />
        <main>{children}</main>
        <footer>
          <div className="wrap">
            <div className="footgrid">
              <div className="footbrand">
                <span className="foot-stamp">28 cities priced</span>
                <Link className="brand" href="/">
                  Budget<b>Trip</b>Guide
                </Link>
                <p>Know the cost<br />before you go.</p>
                <span className="foot-route" aria-hidden="true"><i /><i /><i /><i /></span>
              </div>
              <nav aria-label="Explore">
                <h3>Explore</h3>
                <Link href="/#cities">Cities</Link>
                <Link href="/#planner">Plan</Link>
                <Link href="/#currency">Currency</Link>
                <Link href="/#updates">Updates</Link>
              </nav>
              <nav aria-label="Travel help">
                <h3>Help</h3>
                <Link href="/#solo">Solo</Link>
                <Link href="/#scams">Scam alerts</Link>
                <a href="https://www.gov.uk/foreign-travel-advice" target="_blank" rel="noreferrer">UK travel advice</a>
                <a href="https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories.html" target="_blank" rel="noreferrer">US travel advisories</a>
                <a href="https://travel.gc.ca/travelling/advisories" target="_blank" rel="noreferrer">Canada travel advice</a>
              </nav>
              <nav aria-label="Popular cities">
                <h3>Popular cities</h3>
                <Link href="/cities/bangkok">Bangkok</Link>
                <Link href="/cities/goa">Goa</Link>
                <Link href="/cities/jaipur">Jaipur</Link>
                <Link href="/cities/bali">Bali</Link>
                <Link href="/cities/bundi">Bundi</Link>
                <Link href="/cities/orchha">Orchha</Link>
                <Link href="/cities/pai">Pai</Link>
                <Link href="/cities/ella">Ella</Link>
              </nav>
            </div>
            <div className="footbase">
              <span>Estimates only. Check before you book.</span>
              <span>
                Developed by{' '}
                <a href="https://yallahhabibi.is-a.dev/">Yallah Habibi</a>
              </span>
            </div>
          </div>
        </footer>
        <BackToTop />
      </body>
    </html>
  );
}
