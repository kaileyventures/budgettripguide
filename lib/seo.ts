export const SITE = 'https://budgettripguide.pages.dev';
export const SITE_NAME = 'BudgetTripGuide';
export const OG_IMAGE =
  'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&h=630&q=80';

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

// Last day city prices and plans were checked and updated. Used as the
// honest lastModified in the sitemap and dateModified in schema. Bump it
// only when the data itself changes, not on every deploy.
export const CONTENT_UPDATED = '2026-12-20';

export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: SITE_NAME,
  url: SITE,
  logo: `${SITE}/icon.svg`,
  description:
    'Budget trip cost per day, day by day plans, stay links and currency rates for cities in India and abroad.',
  sameAs: ['https://github.com/kaileyventures/budgettripguide'],
};
