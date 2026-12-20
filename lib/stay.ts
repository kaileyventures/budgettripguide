// Stay search links. Plain search pages, no prices promised here.
// Patterns checked with curl on 2026-12-20:
// Hostelworld /hostels/asia/<country>/<city>/ 200, Booking searchresults 202,
// Agoda /city/<city>-<iso2>.html 200, Goibibo find-hotels-in-<city> 200.
// MakeMyTrip timed out from the sandbox, so India uses Goibibo.

export type StayCity = { name: string; country: string; region?: string };
export type StayLink = { name: string; note: string; href: string };

const slug = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Hostelworld groups by continent, Agoda by ISO country code.
const CONTINENT: Record<string, string> = {
  India: 'asia', Thailand: 'asia', Vietnam: 'asia', Indonesia: 'asia',
  Nepal: 'asia', UAE: 'asia', Singapore: 'asia', Malaysia: 'asia',
  'Sri Lanka': 'asia', Cambodia: 'asia', Laos: 'asia', Philippines: 'asia',
  Japan: 'asia', 'South Korea': 'asia', China: 'asia', Taiwan: 'asia',
  'Hong Kong': 'asia', Bhutan: 'asia', Bangladesh: 'asia', Maldives: 'asia',
  Turkey: 'europe', Georgia: 'asia', Uzbekistan: 'asia', Kazakhstan: 'asia',
  Egypt: 'africa', Morocco: 'africa', Kenya: 'africa',
  France: 'europe', Italy: 'europe', Spain: 'europe', Portugal: 'europe',
  Germany: 'europe', Netherlands: 'europe', 'United Kingdom': 'europe',
  Greece: 'europe', Croatia: 'europe', Hungary: 'europe', Poland: 'europe',
  Australia: 'oceania', 'New Zealand': 'oceania',
  USA: 'north-america', 'United States': 'north-america', Canada: 'north-america',
  Mexico: 'north-america', Brazil: 'south-america', Peru: 'south-america',
};

const ISO2: Record<string, string> = {
  India: 'in', Thailand: 'th', Vietnam: 'vn', Indonesia: 'id', Nepal: 'np',
  UAE: 'ae', Singapore: 'sg', Malaysia: 'my', 'Sri Lanka': 'lk',
  Cambodia: 'kh', Laos: 'la', Philippines: 'ph', Japan: 'jp',
  'South Korea': 'kr', China: 'cn', Taiwan: 'tw', 'Hong Kong': 'hk',
  Bhutan: 'bt', Bangladesh: 'bd', Maldives: 'mv', Turkey: 'tr',
  Georgia: 'ge', Uzbekistan: 'uz', Kazakhstan: 'kz', Egypt: 'eg',
  Morocco: 'ma', Kenya: 'ke', France: 'fr', Italy: 'it', Spain: 'es',
  Portugal: 'pt', Germany: 'de', Netherlands: 'nl', 'United Kingdom': 'gb',
  Greece: 'gr', Croatia: 'hr', Hungary: 'hu', Poland: 'pl',
  Australia: 'au', 'New Zealand': 'nz', USA: 'us', 'United States': 'us',
  Canada: 'ca', Mexico: 'mx', Brazil: 'br', Peru: 'pe',
};

// Some sites list the city under its older name.
const CITY_SLUG: Record<string, string> = { Mysuru: 'mysore' };

const HW_COUNTRY: Record<string, string> = {
  UAE: 'united-arab-emirates',
  USA: 'usa',
  'United Kingdom': 'england',
};

export function stayLinks(city: StayCity, home?: { code: string; currency: string }): StayLink[] {
  const q = encodeURIComponent(`${city.name}, ${city.country}`);
  const citySlug = CITY_SLUG[city.name] ?? slug(city.name);
  const continent = CONTINENT[city.country] ?? 'asia';
  const hwCountry = HW_COUNTRY[city.country] ?? slug(city.country);
  const iso = ISO2[city.country];

  const links: StayLink[] = [
    {
      name: 'Hostelworld',
      note: 'dorms',
      href: `https://www.hostelworld.com/hostels/${continent}/${hwCountry}/${citySlug}/`,
    },
    {
      name: 'Booking.com',
      note: 'hotels',
      href: `https://www.booking.com/searchresults.html?ss=${q}${home ? `&selected_currency=${home.currency}` : ''}`,
    },
    {
      name: 'Agoda',
      note: 'hotels',
      href: iso
        ? `https://www.agoda.com/city/${citySlug}-${iso}.html`
        : `https://www.agoda.com/partners/partnersearch.aspx?textToSearch=${q}`,
    },
  ];

  // Goibibo is an India site. Only show it to India visitors (or when the
  // visitor country is not known yet, which defaults to India).
  if ((city.country === 'India' || city.region === 'India') && (!home || home.code === 'IN')) {
    links.push({
      name: 'Goibibo',
      note: 'India deals',
      href: `https://www.goibibo.com/hotels/find-hotels-in-${citySlug}/`,
    });
  }
  return links;
}

/** Hotel search links pre-filtered to one star class where the site supports it. */
export function luxuryStayLinks(
  city: StayCity,
  stars: 4 | 5,
  home?: { code: string; currency: string },
): StayLink[] {
  const q = encodeURIComponent(`${city.name}, ${city.country}`);
  const citySlug = CITY_SLUG[city.name] ?? slug(city.name);
  const iso = ISO2[city.country];
  const links: StayLink[] = [
    {
      name: 'Booking.com',
      note: `${stars}-star hotels`,
      href: `https://www.booking.com/searchresults.html?ss=${q}&group_adults=1&no_rooms=1&nflt=${encodeURIComponent(`class=${stars}`)}${home ? `&selected_currency=${home.currency}` : ''}`,
    },
    {
      name: 'Agoda',
      note: 'premium hotels',
      href: iso
        ? `https://www.agoda.com/city/${citySlug}-${iso}.html`
        : `https://www.agoda.com/partners/partnersearch.aspx?textToSearch=${q}`,
    },
  ];
  if ((city.country === 'India' || city.region === 'India') && (!home || home.code === 'IN')) {
    links.push({
      name: 'Goibibo',
      note: 'India deals',
      href: `https://www.goibibo.com/hotels/find-hotels-in-${citySlug}/`,
    });
  }
  return links;
}
