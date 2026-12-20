export const SITE = 'https://budgettripguide.pages.dev';
export const SITE_NAME = 'BudgetTripGuide';
export const OG_IMAGE =
  'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&h=630&q=80';

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
