import type { City } from '@/lib/cities';
import { practical } from '@/lib/practical';

// Luxury estimates are stored in INR like every other price on the site and
// converted to the visitor's currency at display time. The existing
// luxuryPerDay figure is the 5-star level total. 4-star is priced below it.
// Totals are per person travelling solo, so the full room is included.
// Sharing a room cuts the stay part roughly in half.
export type LuxuryTier = {
  stars: 4 | 5;
  total: number; // per person per day, solo, full room
  stayLow: number;
  stayHigh: number; // room per night range
  food: number; // per day
  tour: number; // private car, guide and sights per day
};

export type LuxuryGuide = {
  area: string;
  stayType: string;
  four: LuxuryTier;
  five: LuxuryTier;
  highlights: string[];
  note: string;
};

const round500 = (n: number) => Math.max(500, Math.round(n / 500) * 500);
const round100 = (n: number) => Math.max(100, Math.round(n / 100) * 100);

function tier(stars: 4 | 5, total: number): LuxuryTier {
  const stayShare = stars === 5 ? 0.62 : 0.55;
  const foodShare = stars === 5 ? 0.2 : 0.22;
  const stay = total * stayShare;
  return {
    stars,
    total,
    stayLow: round100(stay * (stars === 5 ? 0.85 : 0.8)),
    stayHigh: round100(stay * (stars === 5 ? 1.4 : 1.25)),
    food: round100(total * foodShare),
    tour: round100(total * (1 - stayShare - foodShare)),
  };
}

export function luxuryGuide(city: City): LuxuryGuide {
  const premium = practical[city.slug]?.lodging.at(-1);
  const fiveTotal = city.luxuryPerDay;
  const fourTotal = round500(fiveTotal * 0.62);
  return {
    area: premium?.area ?? city.name,
    stayType: premium?.type ?? 'Premium hotel',
    four: tier(4, fourTotal),
    five: tier(5, fiveTotal),
    highlights: city.days.slice(0, 3),
    note: city.hidden
      ? 'Small place. The best stay may be a heritage house, riad, resort or boutique hotel rather than an official star property. Check the exact rating before booking.'
      : 'Star ratings vary by country and booking site. Check the exact property rating, taxes and cancellation terms before booking.',
  };
}
