/**
 * Single source of truth for company, contact and legal details.
 *
 * Everything user-facing — header, contact section, footer, and the
 * Schema.org JSON-LD in <head> — reads from this file. Change a value here
 * and it updates everywhere, in all three locales.
 */

export interface PostalAddressConfig {
  /** Street and house number, e.g. "Saha tee 18d". */
  street: string;
  /** Town / village, e.g. "Loo". */
  locality: string;
  postalCode: string;
  /** County. Used in structured data; not shown in the UI. */
  region: string;
  /** ISO 3166-1 alpha-2. */
  countryCode: string;
}

export interface OpeningHoursConfig {
  /** Schema.org day names. */
  days: readonly string[];
  /** 24-hour "HH:MM". */
  opens: string;
  closes: string;
}

export interface SiteConfig {
  /** Brand name as shown in the UI. */
  name: string;
  /** Registered legal entity, used in the footer and structured data. */
  legalName: string;
  domain: string;
  url: string;
  email: string;
  /** Formatted for display. */
  phone: string;
  /** E.164, digits only — used for tel: links and structured data. */
  phoneHref: string;
  /**
   * WhatsApp number in the format wa.me requires: international digits with
   * no leading +, spaces or dashes. Defaults to the same line as `phone`.
   * Set a different number if WhatsApp Business runs on its own line, or an
   * empty string to hide every WhatsApp link on the site.
   */
  whatsapp: string;
  address: PostalAddressConfig;
  /** Estonian commercial register code (äriregistri kood). */
  registryCode: string;
  /** EU VAT identifier (KMKR number). */
  vatNumber: string;
  /**
   * Decimal coordinates of the yard. Recommended by Google for LocalBusiness
   * results. null omits them — a pin on the wrong building is worse than no
   * pin, so take them from the address register, not a guess on a map.
   */
  geo: { latitude: number; longitude: number } | null;
  /**
   * Google's LocalBusiness guidance lists `priceRange` as recommended.
   * Free text: '€€', 'Quote on request', etc. Empty string (the default)
   * derives it from src/config/pricing.ts — '390–400 EUR/t' — see
   * buildPriceRange() in src/config/schema.ts.
   */
  priceRange: string;
  /** Year the company was founded, or null to show only the current year. */
  foundedYear: number | null;
  openingHours: OpeningHoursConfig;
  /**
   * Pages about the company on other sites — registry and directory entries.
   * Emitted in the JSON-LD `sameAs` (with the social profiles), which is how
   * search engines and AI assistants tie this site to the registered company.
   * Not shown in the footer: they are not profiles a visitor would follow.
   */
  profiles: readonly string[];
  /** The company's page in the business directory, linked from the footer. */
  registryUrl: string;
  /** Leave a value empty to hide that profile everywhere. */
  social: {
    facebook: string;
    instagram: string;
    linkedin: string;
  };
}

/**
 * The company's page in the Estonian business directory (teatmik.ee, from the
 * Äriregister data). Linked from the footer and listed in the JSON-LD
 * `sameAs`, so Google can tie the site to the legal entity (owner, 02.12.2026).
 */
const REGISTRY_URL = 'https://www.teatmik.ee/en/personlegal/14459624-KR-Wood-O%C3%9C';

export const siteConfig: SiteConfig = {
  name: 'KR Wood',
  legalName: 'KR-Wood OÜ',
  domain: 'krwood.ee',
  url: 'https://krwood.ee',

  email: 'krwood@krwood.ee',

  phone: '+372 5258 200',
  phoneHref: '+3725258200',
  whatsapp: '3725258200',

  address: {
    street: 'Saha tee 18d',
    locality: 'Loo',
    postalCode: '74201',
    region: 'Harju maakond',
    countryCode: 'EE',
  },

  registryCode: '14459624',
  vatNumber: 'EE102060728',

  // The warehouse building, from the Estonian address register (Maa-amet
  // In-ADS, building ME00966727), 11.11.2026. The register now lists the
  // building as "Saha põik 4"; "Saha tee 18d" is its previous address. The
  // owner keeps Saha tee 18d on the site (decided 11.11.2026).
  geo: { latitude: 59.430213, longitude: 24.956551 },
  priceRange: '',

  // Set this once you know it and the footer shows "2018–2026" instead of
  // just the current year.
  foundedYear: null,

  openingHours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },

  registryUrl: REGISTRY_URL,

  profiles: [
    REGISTRY_URL,
    'https://ariregister.rik.ee/est/company/14459624',
    'https://www.inforegister.ee/14459624-KR-WOOD-OU/',
  ],

  // TODO: add the real profile URLs. Empty values are filtered out, so no
  // dead links appear in the footer and no junk reaches `sameAs` in JSON-LD.
  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },
};

/**
 * Formats the postal address on one line, with a localised country name.
 *
 *   formatAddress('Eesti')   -> 'Saha tee 18d, Loo, 74201, Eesti'
 *   formatAddress('Estonia') -> 'Saha tee 18d, Loo, 74201, Estonia'
 */
export function formatAddress(countryName: string): string {
  const { street, locality, postalCode } = siteConfig.address;
  return `${street}, ${locality}, ${postalCode}, ${countryName}`;
}

/**
 * Builds a wa.me deep link, optionally pre-filling the visitor's first
 * message. Returns an empty string when no WhatsApp number is configured.
 */
export function whatsappUrl(message?: string): string {
  if (siteConfig.whatsapp.trim() === '') return '';
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Google Maps deep link for the "Address" row and `hasMap` in JSON-LD. */
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${siteConfig.address.street}, ${siteConfig.address.locality}, ${siteConfig.address.postalCode}, Estonia`,
)}`;

export interface SocialLink {
  key: keyof SiteConfig['social'];
  name: string;
  url: string;
}

const SOCIAL_NAMES: Record<keyof SiteConfig['social'], string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
};

/** Only the profiles that actually have a URL configured. */
export const socialLinks: SocialLink[] = (
  Object.keys(siteConfig.social) as Array<keyof SiteConfig['social']>
)
  .filter((key) => siteConfig.social[key].trim() !== '')
  .map((key) => ({ key, name: SOCIAL_NAMES[key], url: siteConfig.social[key] }));
