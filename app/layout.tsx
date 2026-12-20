import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import './globals.css';
import { Header } from '@/components/Chrome';
import Parallax from '@/components/Parallax';
import { Fraunces, Inter } from 'next/font/google';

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
  metadataBase: new URL('https://budgettripguide.pages.dev'),
  title: {
    default: 'BudgetTripGuide - Budget travel planner for India and the world',
    template: '%s | BudgetTripGuide',
  },
  description:
    'Plan budget trips across India and international cities. Day by day itineraries, estimated per day costs, live currency rates, solo travel help and scam alerts.',
  keywords: [
    'budget travel',
    'itinerary planner',
    'solo travel',
    'cheap travel India',
    'international budget trip',
    'currency converter',
  ],
  openGraph: {
    title: 'BudgetTripGuide',
    description: 'Budget first travel planning, India and international.',
    type: 'website',
  },
  robots: { index: true, follow: true },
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
                <Link className="brand" href="/">
                  Budget<b>Trip</b>Guide
                </Link>
                <p>
                  Budget first, luxury when you want it. Total costs, how to
                  reach, and a day by day plan for every city.
                </p>
              </div>
              <nav aria-label="Explore">
                <h3>Explore</h3>
                <Link href="/#cities">Cities and costs</Link>
                <Link href="/#planner">Itinerary maker</Link>
                <Link href="/#currency">Currency rates</Link>
                <Link href="/#updates">Latest updates</Link>
              </nav>
              <nav aria-label="Travel help">
                <h3>Travel help</h3>
                <Link href="/#solo">Solo travel</Link>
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
                <Link href="/cities/dubai">Dubai</Link>
              </nav>
            </div>
            <div className="footbase">
              <span>
                Prices are planning estimates, check before you book. Photos:
                Unsplash.
              </span>
              <span>
                Developed by{' '}
                <a href="https://yallahhabibi.is-a.dev/">Yallah Habibi</a>
              </span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
