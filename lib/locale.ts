// Visitor home country -> currency. All site prices are stored in INR
// (estimates) and converted for display. Rates are units per 1 INR.
// Fallbacks are rough saved rates; live rates replace them when they load
// and pass the plausibility check in components/Locale.tsx.

export type HomeCountry = {
  code: string; name: string; currency: string; locale: string;
  advice?: { label: string; href: string };
};

export const HOME_COUNTRIES: HomeCountry[] = [
  { code: 'IN', name: 'India', currency: 'INR', locale: 'en-IN', advice: { label: 'India MEA', href: 'https://www.mea.gov.in/travel-advisories.htm' } },
  { code: 'US', name: 'United States', currency: 'USD', locale: 'en-US', advice: { label: 'US advisories', href: 'https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories.html' } },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', locale: 'en-GB', advice: { label: 'UK advice', href: 'https://www.gov.uk/foreign-travel-advice' } },
  { code: 'CA', name: 'Canada', currency: 'CAD', locale: 'en-CA', advice: { label: 'Canada advice', href: 'https://travel.gc.ca/travelling/advisories' } },
  { code: 'AU', name: 'Australia', currency: 'AUD', locale: 'en-AU', advice: { label: 'Smartraveller', href: 'https://www.smartraveller.gov.au/destinations' } },
  { code: 'NZ', name: 'New Zealand', currency: 'NZD', locale: 'en-NZ', advice: { label: 'SafeTravel NZ', href: 'https://www.safetravel.govt.nz/' } },
  { code: 'AE', name: 'UAE', currency: 'AED', locale: 'en-AE' },
  { code: 'SG', name: 'Singapore', currency: 'SGD', locale: 'en-SG' },
  { code: 'MY', name: 'Malaysia', currency: 'MYR', locale: 'en-MY' },
  { code: 'TH', name: 'Thailand', currency: 'THB', locale: 'en-TH' },
  { code: 'VN', name: 'Vietnam', currency: 'VND', locale: 'en-VN' },
  { code: 'ID', name: 'Indonesia', currency: 'IDR', locale: 'en-ID' },
  { code: 'NP', name: 'Nepal', currency: 'NPR', locale: 'en-NP' },
  { code: 'LK', name: 'Sri Lanka', currency: 'LKR', locale: 'en-LK' },
  { code: 'KH', name: 'Cambodia', currency: 'KHR', locale: 'en-KH' },
  { code: 'LA', name: 'Laos', currency: 'LAK', locale: 'en-LA' },
  { code: 'GE', name: 'Georgia', currency: 'GEL', locale: 'en-GE' },
  { code: 'KZ', name: 'Kazakhstan', currency: 'KZT', locale: 'en-KZ' },
  { code: 'MA', name: 'Morocco', currency: 'MAD', locale: 'en-MA' },
  { code: 'DE', name: 'Germany', currency: 'EUR', locale: 'de-DE' },
  { code: 'FR', name: 'France', currency: 'EUR', locale: 'fr-FR' },
  { code: 'ES', name: 'Spain', currency: 'EUR', locale: 'es-ES' },
  { code: 'IT', name: 'Italy', currency: 'EUR', locale: 'it-IT' },
  { code: 'NL', name: 'Netherlands', currency: 'EUR', locale: 'nl-NL' },
  { code: 'IE', name: 'Ireland', currency: 'EUR', locale: 'en-IE', advice: { label: 'Ireland DFA', href: 'https://www.dfa.ie/travel/travel-advice/' } },
  { code: 'PT', name: 'Portugal', currency: 'EUR', locale: 'pt-PT' },
  { code: 'GR', name: 'Greece', currency: 'EUR', locale: 'el-GR' },
  { code: 'CH', name: 'Switzerland', currency: 'CHF', locale: 'de-CH' },
  { code: 'SE', name: 'Sweden', currency: 'SEK', locale: 'sv-SE' },
  { code: 'NO', name: 'Norway', currency: 'NOK', locale: 'nb-NO' },
  { code: 'DK', name: 'Denmark', currency: 'DKK', locale: 'da-DK' },
  { code: 'PL', name: 'Poland', currency: 'PLN', locale: 'pl-PL' },
  { code: 'JP', name: 'Japan', currency: 'JPY', locale: 'ja-JP' },
  { code: 'KR', name: 'South Korea', currency: 'KRW', locale: 'ko-KR' },
  { code: 'CN', name: 'China', currency: 'CNY', locale: 'zh-CN' },
  { code: 'HK', name: 'Hong Kong', currency: 'HKD', locale: 'en-HK' },
  { code: 'PH', name: 'Philippines', currency: 'PHP', locale: 'en-PH' },
  { code: 'BD', name: 'Bangladesh', currency: 'BDT', locale: 'en-BD' },
  { code: 'PK', name: 'Pakistan', currency: 'PKR', locale: 'en-PK' },
  { code: 'SA', name: 'Saudi Arabia', currency: 'SAR', locale: 'en-SA' },
  { code: 'QA', name: 'Qatar', currency: 'QAR', locale: 'en-QA' },
  { code: 'KW', name: 'Kuwait', currency: 'KWD', locale: 'en-KW' },
  { code: 'OM', name: 'Oman', currency: 'OMR', locale: 'en-OM' },
  { code: 'ZA', name: 'South Africa', currency: 'ZAR', locale: 'en-ZA' },
  { code: 'KE', name: 'Kenya', currency: 'KES', locale: 'en-KE' },
  { code: 'EG', name: 'Egypt', currency: 'EGP', locale: 'en-EG' },
  { code: 'TR', name: 'Turkey', currency: 'TRY', locale: 'tr-TR' },
  { code: 'BR', name: 'Brazil', currency: 'BRL', locale: 'pt-BR' },
  { code: 'MX', name: 'Mexico', currency: 'MXN', locale: 'es-MX' },
  { code: 'AR', name: 'Argentina', currency: 'ARS', locale: 'es-AR' },
  { code: 'CL', name: 'Chile', currency: 'CLP', locale: 'es-CL' },
  { code: 'CO', name: 'Colombia', currency: 'COP', locale: 'es-CO' },
  { code: 'PE', name: 'Peru', currency: 'PEN', locale: 'es-PE' },
  // Everywhere else, A to Z. Search in the top bar finds any of these.
  { code: 'AF', name: 'Afghanistan', currency: 'AFN', locale: 'en-AF' },
  { code: 'AX', name: 'Aland Islands', currency: 'EUR', locale: 'en-AX' },
  { code: 'AL', name: 'Albania', currency: 'ALL', locale: 'en-AL' },
  { code: 'DZ', name: 'Algeria', currency: 'DZD', locale: 'en-DZ' },
  { code: 'AD', name: 'Andorra', currency: 'EUR', locale: 'en-AD' },
  { code: 'AO', name: 'Angola', currency: 'AOA', locale: 'en-AO' },
  { code: 'AG', name: 'Antigua and Barbuda', currency: 'XCD', locale: 'en-AG' },
  { code: 'AM', name: 'Armenia', currency: 'AMD', locale: 'en-AM' },
  { code: 'AW', name: 'Aruba', currency: 'AWG', locale: 'en-AW' },
  { code: 'AT', name: 'Austria', currency: 'EUR', locale: 'en-AT' },
  { code: 'AZ', name: 'Azerbaijan', currency: 'AZN', locale: 'en-AZ' },
  { code: 'BS', name: 'Bahamas', currency: 'BSD', locale: 'en-BS' },
  { code: 'BH', name: 'Bahrain', currency: 'BHD', locale: 'en-BH' },
  { code: 'BB', name: 'Barbados', currency: 'BBD', locale: 'en-BB' },
  { code: 'BY', name: 'Belarus', currency: 'BYN', locale: 'en-BY' },
  { code: 'BE', name: 'Belgium', currency: 'EUR', locale: 'en-BE' },
  { code: 'BZ', name: 'Belize', currency: 'BZD', locale: 'en-BZ' },
  { code: 'BJ', name: 'Benin', currency: 'XOF', locale: 'en-BJ' },
  { code: 'BM', name: 'Bermuda', currency: 'BMD', locale: 'en-BM' },
  { code: 'BT', name: 'Bhutan', currency: 'BTN', locale: 'en-BT' },
  { code: 'BO', name: 'Bolivia', currency: 'BOB', locale: 'en-BO' },
  { code: 'BA', name: 'Bosnia and Herzegovina', currency: 'BAM', locale: 'en-BA' },
  { code: 'BW', name: 'Botswana', currency: 'BWP', locale: 'en-BW' },
  { code: 'BN', name: 'Brunei', currency: 'BND', locale: 'en-BN' },
  { code: 'BG', name: 'Bulgaria', currency: 'EUR', locale: 'en-BG' },
  { code: 'BF', name: 'Burkina Faso', currency: 'XOF', locale: 'en-BF' },
  { code: 'BI', name: 'Burundi', currency: 'BIF', locale: 'en-BI' },
  { code: 'CV', name: 'Cabo Verde', currency: 'CVE', locale: 'en-CV' },
  { code: 'CM', name: 'Cameroon', currency: 'XAF', locale: 'en-CM' },
  { code: 'KY', name: 'Cayman Islands', currency: 'KYD', locale: 'en-KY' },
  { code: 'TD', name: 'Chad', currency: 'XAF', locale: 'en-TD' },
  { code: 'KM', name: 'Comoros', currency: 'KMF', locale: 'en-KM' },
  { code: 'CG', name: 'Congo', currency: 'XAF', locale: 'en-CG' },
  { code: 'CR', name: 'Costa Rica', currency: 'CRC', locale: 'en-CR' },
  { code: 'CI', name: 'Ivory Coast', currency: 'XOF', locale: 'en-CI' },
  { code: 'HR', name: 'Croatia', currency: 'EUR', locale: 'en-HR' },
  { code: 'CU', name: 'Cuba', currency: 'CUP', locale: 'en-CU' },
  { code: 'CW', name: 'Curacao', currency: 'XCG', locale: 'en-CW' },
  { code: 'CY', name: 'Cyprus', currency: 'EUR', locale: 'en-CY' },
  { code: 'CZ', name: 'Czechia', currency: 'CZK', locale: 'en-CZ' },
  { code: 'CD', name: 'DR Congo', currency: 'CDF', locale: 'en-CD' },
  { code: 'DJ', name: 'Djibouti', currency: 'DJF', locale: 'en-DJ' },
  { code: 'DM', name: 'Dominica', currency: 'XCD', locale: 'en-DM' },
  { code: 'DO', name: 'Dominican Republic', currency: 'DOP', locale: 'en-DO' },
  { code: 'EC', name: 'Ecuador', currency: 'USD', locale: 'en-EC' },
  { code: 'SV', name: 'El Salvador', currency: 'USD', locale: 'en-SV' },
  { code: 'ER', name: 'Eritrea', currency: 'ERN', locale: 'en-ER' },
  { code: 'EE', name: 'Estonia', currency: 'EUR', locale: 'en-EE' },
  { code: 'SZ', name: 'Eswatini', currency: 'SZL', locale: 'en-SZ' },
  { code: 'ET', name: 'Ethiopia', currency: 'ETB', locale: 'en-ET' },
  { code: 'FK', name: 'Falkland Islands', currency: 'FKP', locale: 'en-FK' },
  { code: 'FO', name: 'Faroe Islands', currency: 'DKK', locale: 'en-FO' },
  { code: 'FJ', name: 'Fiji', currency: 'FJD', locale: 'en-FJ' },
  { code: 'FI', name: 'Finland', currency: 'EUR', locale: 'en-FI' },
  { code: 'PF', name: 'French Polynesia', currency: 'XPF', locale: 'en-PF' },
  { code: 'GA', name: 'Gabon', currency: 'XAF', locale: 'en-GA' },
  { code: 'GM', name: 'Gambia', currency: 'GMD', locale: 'en-GM' },
  { code: 'GH', name: 'Ghana', currency: 'GHS', locale: 'en-GH' },
  { code: 'GI', name: 'Gibraltar', currency: 'GIP', locale: 'en-GI' },
  { code: 'GD', name: 'Grenada', currency: 'XCD', locale: 'en-GD' },
  { code: 'GT', name: 'Guatemala', currency: 'GTQ', locale: 'en-GT' },
  { code: 'GG', name: 'Guernsey', currency: 'GBP', locale: 'en-GG' },
  { code: 'GN', name: 'Guinea', currency: 'GNF', locale: 'en-GN' },
  { code: 'GW', name: 'Guinea-Bissau', currency: 'XOF', locale: 'en-GW' },
  { code: 'GY', name: 'Guyana', currency: 'GYD', locale: 'en-GY' },
  { code: 'HT', name: 'Haiti', currency: 'HTG', locale: 'en-HT' },
  { code: 'HN', name: 'Honduras', currency: 'HNL', locale: 'en-HN' },
  { code: 'HU', name: 'Hungary', currency: 'HUF', locale: 'en-HU' },
  { code: 'IS', name: 'Iceland', currency: 'ISK', locale: 'en-IS' },
  { code: 'IR', name: 'Iran', currency: 'IRR', locale: 'en-IR' },
  { code: 'IQ', name: 'Iraq', currency: 'IQD', locale: 'en-IQ' },
  { code: 'IM', name: 'Isle of Man', currency: 'GBP', locale: 'en-IM' },
  { code: 'IL', name: 'Israel', currency: 'ILS', locale: 'en-IL' },
  { code: 'JM', name: 'Jamaica', currency: 'JMD', locale: 'en-JM' },
  { code: 'JE', name: 'Jersey', currency: 'GBP', locale: 'en-JE' },
  { code: 'JO', name: 'Jordan', currency: 'JOD', locale: 'en-JO' },
  { code: 'KI', name: 'Kiribati', currency: 'AUD', locale: 'en-KI' },
  { code: 'XK', name: 'Kosovo', currency: 'EUR', locale: 'en-XK' },
  { code: 'KG', name: 'Kyrgyzstan', currency: 'KGS', locale: 'en-KG' },
  { code: 'LV', name: 'Latvia', currency: 'EUR', locale: 'en-LV' },
  { code: 'LB', name: 'Lebanon', currency: 'LBP', locale: 'en-LB' },
  { code: 'LS', name: 'Lesotho', currency: 'LSL', locale: 'en-LS' },
  { code: 'LR', name: 'Liberia', currency: 'LRD', locale: 'en-LR' },
  { code: 'LY', name: 'Libya', currency: 'LYD', locale: 'en-LY' },
  { code: 'LI', name: 'Liechtenstein', currency: 'CHF', locale: 'en-LI' },
  { code: 'LT', name: 'Lithuania', currency: 'EUR', locale: 'en-LT' },
  { code: 'LU', name: 'Luxembourg', currency: 'EUR', locale: 'en-LU' },
  { code: 'MO', name: 'Macau', currency: 'MOP', locale: 'en-MO' },
  { code: 'MG', name: 'Madagascar', currency: 'MGA', locale: 'en-MG' },
  { code: 'MW', name: 'Malawi', currency: 'MWK', locale: 'en-MW' },
  { code: 'MV', name: 'Maldives', currency: 'MVR', locale: 'en-MV' },
  { code: 'ML', name: 'Mali', currency: 'XOF', locale: 'en-ML' },
  { code: 'MT', name: 'Malta', currency: 'EUR', locale: 'en-MT' },
  { code: 'MR', name: 'Mauritania', currency: 'MRU', locale: 'en-MR' },
  { code: 'MU', name: 'Mauritius', currency: 'MUR', locale: 'en-MU' },
  { code: 'MD', name: 'Moldova', currency: 'MDL', locale: 'en-MD' },
  { code: 'MC', name: 'Monaco', currency: 'EUR', locale: 'en-MC' },
  { code: 'MN', name: 'Mongolia', currency: 'MNT', locale: 'en-MN' },
  { code: 'ME', name: 'Montenegro', currency: 'EUR', locale: 'en-ME' },
  { code: 'MZ', name: 'Mozambique', currency: 'MZN', locale: 'en-MZ' },
  { code: 'MM', name: 'Myanmar', currency: 'MMK', locale: 'en-MM' },
  { code: 'NA', name: 'Namibia', currency: 'NAD', locale: 'en-NA' },
  { code: 'NR', name: 'Nauru', currency: 'AUD', locale: 'en-NR' },
  { code: 'NC', name: 'New Caledonia', currency: 'XPF', locale: 'en-NC' },
  { code: 'NI', name: 'Nicaragua', currency: 'NIO', locale: 'en-NI' },
  { code: 'NE', name: 'Niger', currency: 'XOF', locale: 'en-NE' },
  { code: 'NG', name: 'Nigeria', currency: 'NGN', locale: 'en-NG' },
  { code: 'MK', name: 'North Macedonia', currency: 'MKD', locale: 'en-MK' },
  { code: 'PS', name: 'Palestine', currency: 'ILS', locale: 'en-PS' },
  { code: 'PA', name: 'Panama', currency: 'USD', locale: 'en-PA' },
  { code: 'PG', name: 'Papua New Guinea', currency: 'PGK', locale: 'en-PG' },
  { code: 'PY', name: 'Paraguay', currency: 'PYG', locale: 'en-PY' },
  { code: 'RO', name: 'Romania', currency: 'RON', locale: 'en-RO' },
  { code: 'RU', name: 'Russia', currency: 'RUB', locale: 'en-RU' },
  { code: 'RW', name: 'Rwanda', currency: 'RWF', locale: 'en-RW' },
  { code: 'KN', name: 'Saint Kitts and Nevis', currency: 'XCD', locale: 'en-KN' },
  { code: 'LC', name: 'Saint Lucia', currency: 'XCD', locale: 'en-LC' },
  { code: 'VC', name: 'Saint Vincent and the Grenadines', currency: 'XCD', locale: 'en-VC' },
  { code: 'WS', name: 'Samoa', currency: 'WST', locale: 'en-WS' },
  { code: 'SM', name: 'San Marino', currency: 'EUR', locale: 'en-SM' },
  { code: 'ST', name: 'Sao Tome and Principe', currency: 'STN', locale: 'en-ST' },
  { code: 'SN', name: 'Senegal', currency: 'XOF', locale: 'en-SN' },
  { code: 'RS', name: 'Serbia', currency: 'RSD', locale: 'en-RS' },
  { code: 'SC', name: 'Seychelles', currency: 'SCR', locale: 'en-SC' },
  { code: 'SL', name: 'Sierra Leone', currency: 'SLE', locale: 'en-SL' },
  { code: 'SK', name: 'Slovakia', currency: 'EUR', locale: 'en-SK' },
  { code: 'SI', name: 'Slovenia', currency: 'EUR', locale: 'en-SI' },
  { code: 'SB', name: 'Solomon Islands', currency: 'SBD', locale: 'en-SB' },
  { code: 'SO', name: 'Somalia', currency: 'SOS', locale: 'en-SO' },
  { code: 'SS', name: 'South Sudan', currency: 'SSP', locale: 'en-SS' },
  { code: 'SD', name: 'Sudan', currency: 'SDG', locale: 'en-SD' },
  { code: 'SR', name: 'Suriname', currency: 'SRD', locale: 'en-SR' },
  { code: 'SY', name: 'Syria', currency: 'SYP', locale: 'en-SY' },
  { code: 'TW', name: 'Taiwan', currency: 'TWD', locale: 'en-TW' },
  { code: 'TJ', name: 'Tajikistan', currency: 'TJS', locale: 'en-TJ' },
  { code: 'TZ', name: 'Tanzania', currency: 'TZS', locale: 'en-TZ' },
  { code: 'TL', name: 'Timor-Leste', currency: 'USD', locale: 'en-TL' },
  { code: 'TG', name: 'Togo', currency: 'XOF', locale: 'en-TG' },
  { code: 'TO', name: 'Tonga', currency: 'TOP', locale: 'en-TO' },
  { code: 'TT', name: 'Trinidad and Tobago', currency: 'TTD', locale: 'en-TT' },
  { code: 'TN', name: 'Tunisia', currency: 'TND', locale: 'en-TN' },
  { code: 'TM', name: 'Turkmenistan', currency: 'TMT', locale: 'en-TM' },
  { code: 'TV', name: 'Tuvalu', currency: 'AUD', locale: 'en-TV' },
  { code: 'UG', name: 'Uganda', currency: 'UGX', locale: 'en-UG' },
  { code: 'UA', name: 'Ukraine', currency: 'UAH', locale: 'en-UA' },
  { code: 'UY', name: 'Uruguay', currency: 'UYU', locale: 'en-UY' },
  { code: 'UZ', name: 'Uzbekistan', currency: 'UZS', locale: 'en-UZ' },
  { code: 'VU', name: 'Vanuatu', currency: 'VUV', locale: 'en-VU' },
  { code: 'VE', name: 'Venezuela', currency: 'VES', locale: 'en-VE' },
  { code: 'YE', name: 'Yemen', currency: 'YER', locale: 'en-YE' },
  { code: 'ZM', name: 'Zambia', currency: 'ZMW', locale: 'en-ZM' },
  { code: 'ZW', name: 'Zimbabwe', currency: 'ZWG', locale: 'en-ZW' },
];

export const homeByCode = (code?: string | null): HomeCountry =>
  HOME_COUNTRIES.find((c) => c.code === (code ?? '').toUpperCase()) ?? HOME_COUNTRIES[0];

export const isHomeCode = (code?: string | null): boolean =>
  HOME_COUNTRIES.some((c) => c.code === (code ?? '').toUpperCase());

// Units per 1 INR, saved fallback. VND/IDR/NPR/LKR/KHR/LAK/KRW/COP/ARS/CLP
// are worth less than a rupee, so those numbers are big, not small.
export const FALLBACK_RATES: Record<string, number> = {
  INR: 1, USD: 0.011, GBP: 0.0087, EUR: 0.010, CAD: 0.0155, AUD: 0.017,
  NZD: 0.019, AED: 0.044, SGD: 0.015, MYR: 0.047, THB: 0.37, VND: 285,
  IDR: 188, NPR: 1.6, LKR: 3.6, KHR: 46, LAK: 245, GEL: 0.030, KZT: 5.6,
  MAD: 0.11, CHF: 0.0098, SEK: 0.117, NOK: 0.122, DKK: 0.083, PLN: 0.044,
  JPY: 1.72, KRW: 15.6, CNY: 0.080, HKD: 0.087, PHP: 0.64, BDT: 1.33,
  PKR: 3.1, SAR: 0.042, QAR: 0.040, KWD: 0.0034, OMR: 0.0043, ZAR: 0.20,
  KES: 1.43, EGP: 0.56, TRY: 0.47, BRL: 0.067, MXN: 0.22, ARS: 11,
  CLP: 10.6, COP: 48, PEN: 0.042,
  AFN: 0.7218, ALL: 0.9042, AMD: 3.878, AOA: 10.21, AWG: 0.01932, AZN: 0.0184,
  BAM: 0.01982, BBD: 0.02158, BHD: 0.004057, BIF: 32.59, BMD: 0.01079, BND: 0.01411,
  BOB: 0.1275, BSD: 0.01079, BTN: 1, BWP: 0.1601, BYN: 0.03273, BZD: 0.02158,
  CDF: 25.05, CRC: 4.784, CUP: 0.259, CVE: 1.117, CZK: 0.248, DJF: 1.918,
  DOP: 0.6662, DZD: 1.515, ERN: 0.1619, ETB: 1.752, FJD: 0.02532, FKP: 0.008474,
  GHS: 0.1306, GIP: 0.008474, GMD: 0.8101, GNF: 96.7, GTQ: 0.08274, GYD: 2.271,
  HNL: 0.2905, HTG: 1.419, HUF: 3.7, ILS: 0.03581, IQD: 16.38, IRR: 2.205e+04,
  ISK: 1.379, JMD: 1.718, JOD: 0.007651, KGS: 0.9474, KMF: 4.985, KYD: 0.008993,
  LBP: 965.8, LRD: 1.747, LSL: 0.1921, LYD: 0.07072, MDL: 0.2022, MGA: 50.1,
  MKD: 0.6198, MMK: 22.67, MNT: 39.35, MOP: 0.08742, MRU: 0.4447, MUR: 0.5141,
  MVR: 0.167, MWK: 18.91, MZN: 0.6921, NAD: 0.1921, NGN: 15.03, NIO: 0.3978,
  PGK: 0.04886, PYG: 67.45, RON: 0.05417, RSD: 1.192, RUB: 0.9029, RWF: 16.06,
  SBD: 0.08784, SCR: 0.1581, SDG: 4.837, SLE: 0.248, SOS: 6.182, SRD: 0.4065,
  SSP: 67.73, STN: 0.2482, SYP: 1.316, SZL: 0.1921, TJS: 0.1006, TMT: 0.03791,
  TND: 0.0338, TOP: 0.02637, TTD: 0.07318, TWD: 0.3571, TZS: 29.92, UAH: 0.4899,
  UGX: 47.18, UYU: 0.4518, UZS: 132.1, VES: 10.22, VUV: 1.338, WST: 0.03071,
  XAF: 6.646, XCD: 0.02914, XCG: 0.01932, XOF: 6.646, XPF: 1.209, YER: 2.556,
  ZMW: 0.2384, ZWG: 0.2843,
};

export function plausibleRate(code: string, rate: unknown): rate is number {
  if (typeof rate !== 'number' || !Number.isFinite(rate) || rate <= 0) return false;
  if (code === 'INR') return rate > 0.99 && rate < 1.01;
  const base = FALLBACK_RATES[code];
  return base !== undefined && rate > base * 0.4 && rate < base * 2.5;
}

function roundNice(v: number): number {
  const a = Math.abs(v);
  if (a >= 100000) return Math.round(v / 1000) * 1000;
  if (a >= 10000) return Math.round(v / 100) * 100;
  if (a >= 1000) return Math.round(v / 10) * 10;
  if (a >= 10) return Math.round(v);
  return Math.round(v * 100) / 100;
}

/** Format an INR estimate in the visitor's currency. */
export function formatMoney(inrAmount: number, home: HomeCountry, rates: Record<string, number>): string {
  const rate = rates[home.currency] ?? FALLBACK_RATES[home.currency] ?? 1;
  const value = roundNice(inrAmount * rate);
  try {
    return new Intl.NumberFormat(home.locale, {
      style: 'currency', currency: home.currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: Math.abs(value) < 10 && !Number.isInteger(value) ? 2 : 0,
    }).format(value);
  } catch {
    return `${home.currency} ${value.toLocaleString('en-US')}`;
  }
}

/** Convert ₹ amounts embedded in guide text, e.g. "cab ₹900-1,300". */
export function convertText(text: string, home: HomeCountry, rates: Record<string, number>): string {
  if (home.currency === 'INR') return text;
  const num = (s: string) => Number(s.replace(/,/g, ''));
  return text.replace(
    /₹\s*(\d+(?:,\d{3})*)(?:\s*[-–]\s*(\d+(?:,\d{3})*))?/g,
    (_m, a: string, b?: string) =>
      b ? `${formatMoney(num(a), home, rates)}-${formatMoney(num(b), home, rates)}`
        : formatMoney(num(a), home, rates),
  );
}

const DEST_ALIASES: Record<string, string> = {
  UAE: 'AE', USA: 'US', 'United States': 'US', 'United Kingdom': 'GB',
};

export const destCode = (country: string): string | undefined =>
  DEST_ALIASES[country] ?? HOME_COUNTRIES.find((c) => c.name === country)?.code;

/**
 * Visa note for the visitor. The stored notes are written for Indian
 * passports, so only India visitors see them. Everyone else gets an honest
 * check-officially note instead of another passport's rules.
 */
export function visaText(home: HomeCountry, destCountry: string, indianNote: string): string {
  if (destCode(destCountry) === home.code) {
    return `Domestic trip for ${home.name} travellers. Carry a government photo ID for hotel check-in.`;
  }
  if (home.code === 'IN') return indianNote;
  return `Entry rules depend on your ${home.name} passport. Check the official ${destCountry} immigration or embassy site before booking, and carry return ticket and hotel proof.`;
}

export function visaLabel(home: HomeCountry): string {
  return home.code === 'IN' ? 'Visa, Indian passport' : `Visa, ${home.name} passport`;
}

/** SIM notes for India cities assume an Indian SIM. Fix for other visitors. */
export function simText(home: HomeCountry, destCountry: string, note: string): string {
  if (home.code !== 'IN' && destCode(destCountry) === 'IN' && /Indian SIM/i.test(note)) {
    return 'Local SIM or eSIM with passport at an official store, or an eSIM before you fly. Jio and Airtel have the widest coverage.';
  }
  return note;
}
