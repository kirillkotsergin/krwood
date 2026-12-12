/**
 * Schema.org structured data for krwood.ee.
 *
 * Every page carries **one** JSON-LD script with a linked `@graph`, in the
 * page's language (owner's brief, 11.12.2026), built by `buildPageGraph` and
 * emitted by `src/layouts/Layout.astro`:
 *
 *   every page     the business (`#organization`), the site (`#website`),
 *                  the page (`…#webpage`)
 *   home pages     + the offer catalogue of all four products, `FAQPage`
 *   product pages  + `BreadcrumbList`, `Product` with its `Offer`, `FAQPage`
 *   404            the business only
 *
 * Nodes refer to each other by `@id`, so a crawler reads one business, one
 * site and one product per product, whichever page it lands on.
 *
 * The brief asked for the type `FuelSupplier`. Schema.org has no such type
 * (checked 11.12.2026, https://schema.org/FuelSupplier is a 404), and an
 * unknown type is an error in Google's validator. The business is typed
 * `Store` + `WholesaleStore` instead — both LocalBusiness subtypes, so the
 * address, hours, geo and area served are all read as a local business's.
 *
 * Validate changes with:
 *   https://validator.schema.org/
 *   https://search.google.com/test/rich-results
 */

import { siteConfig, mapUrl, socialLinks } from './site';
import {
  pricing,
  priceValidUntil,
  PRICE_CURRENCY,
  PRICE_UNIT_CODE,
  PRICES_INCLUDE_VAT,
  PRODUCT_IDS,
  type ProductKey,
} from './pricing';
import {
  averageRating,
  reviewsFor,
  REVIEW_BEST_RATING,
  REVIEW_WORST_RATING,
} from './reviews';
import { PELLET_CERTIFICATION, type SpecRow } from './specs';
import type { FaqEntry } from './faq';
import { languageTags } from '../i18n/ui';

type Node = Record<string, unknown>;

/** A stable, locale-independent node id so all pages reference one entity. */
export const ORGANIZATION_ID = `${siteConfig.url}/#organization`;

/** The one `WebSite` node, referenced by every page's `WebPage`. */
export const WEBSITE_ID = `${siteConfig.url}/#website`;

export interface SchemaProduct {
  /** Which entry in `src/config/pricing.ts` prices this product. */
  key: ProductKey;
  name: string;
  description: string;
  /** Absolute canonical URL of the product's own page. */
  url: string;
  /** Localised category, e.g. "Puidupelletid". */
  category: string;
  /** Raw material, localised. Omitted from the node when not given. */
  material?: string;
  /**
   * Localised spec rows — the same ones the visible tables render, from
   * src/config/specs.ts — emitted as `additionalProperty`.
   */
  properties?: SpecRow[];
  /** Set for products certified ENplus A1; emitted as `hasCertification`. */
  enplusCertified?: boolean;
  /**
   * Absolute URL of a photo of the product itself. Omitted rather than
   * filled with a banner: Google wants the product, not a graphic about it.
   */
  image?: string;
}

/** Spec rows as Schema.org `PropertyValue` nodes. */
export function buildAdditionalProperties(rows: SpecRow[]): Node[] {
  return rows.map((row) => ({ '@type': 'PropertyValue', name: row.label, value: row.value }));
}

/**
 * The ENplus A1 certification as a Schema.org `Certification`, the type
 * Google reads from `Product.hasCertification`.
 */
export function buildPelletCertification(): Node {
  return {
    '@type': 'Certification',
    name: PELLET_CERTIFICATION.name,
    issuedBy: {
      '@type': 'Organization',
      name: PELLET_CERTIFICATION.issuedBy,
      url: PELLET_CERTIFICATION.issuedByUrl,
    },
  };
}

/**
 * A priced `Offer`: the retail price per tonne, VAT included.
 *
 * `price` is a string with two decimals ("400.00"), as the brief asks — a
 * plain number is just as valid, but a currency sign inside the value is an
 * error. The unit (one tonne) and the VAT position are stated in the
 * `UnitPriceSpecification`. There is no `eligibleQuantity` any more: the
 * price applies from one pallet or Big Bag, and the wholesale price from
 * 24 t is quoted on request, not published.
 */
export function buildOffer(key: ProductKey, url: string): Node {
  const price = pricing[key].amount.toFixed(2);
  const validUntil = priceValidUntil();

  return {
    '@type': 'Offer',
    url,
    price,
    priceCurrency: PRICE_CURRENCY,
    ...(validUntil !== undefined ? { priceValidUntil: validUntil } : {}),
    availability: 'https://schema.org/InStock',
    itemCondition: 'https://schema.org/NewCondition',
    businessFunction: 'https://purl.org/goodrelations/v1#Sell',
    seller: { '@id': ORGANIZATION_ID },
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price,
      priceCurrency: PRICE_CURRENCY,
      unitCode: PRICE_UNIT_CODE,
      valueAddedTaxIncluded: PRICES_INCLUDE_VAT,
      referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: PRICE_UNIT_CODE },
    },
  };
}

/**
 * `review` and `aggregateRating` for a product — or nothing at all.
 *
 * They are emitted only from real reviews in `src/config/reviews.ts`, which is
 * empty by design: an `aggregateRating` with nothing behind it is invalid
 * markup and a policy violation. See the note at the top of that file.
 */
export function buildReviewNodes(key: ProductKey): Node {
  const own = reviewsFor(key);
  const average = averageRating(key);

  if (own.length === 0 || average === null) return {};

  return {
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: average,
      reviewCount: own.length,
      ratingCount: own.length,
      bestRating: REVIEW_BEST_RATING,
      worstRating: REVIEW_WORST_RATING,
    },
    review: own.map((review) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: review.author },
      datePublished: review.datePublished,
      reviewBody: review.body,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating,
        bestRating: REVIEW_BEST_RATING,
        worstRating: REVIEW_WORST_RATING,
      },
    })),
  };
}

/** A `Product` node carrying its own priced offer. */
export function buildProduct(product: SchemaProduct): Node {
  return {
    '@type': 'Product',
    '@id': PRODUCT_IDS[product.key],
    name: product.name,
    description: product.description,
    url: product.url,
    ...(product.image !== undefined ? { image: product.image } : {}),
    brand: { '@type': 'Brand', name: siteConfig.name },
    category: product.category,
    ...(product.material !== undefined ? { material: product.material } : {}),
    ...(product.properties !== undefined
      ? { additionalProperty: buildAdditionalProperties(product.properties) }
      : {}),
    ...(product.enplusCertified ? { hasCertification: buildPelletCertification() } : {}),
    offers: buildOffer(product.key, product.url),
    ...buildReviewNodes(product.key),
  };
}

/**
 * `priceRange` for the business: the cheapest to the dearest product, per
 * tonne, from src/config/pricing.ts — so it follows a price change by itself.
 * `siteConfig.priceRange`, when set, overrides it.
 */
export function buildPriceRange(): string {
  if (siteConfig.priceRange !== '') return siteConfig.priceRange;
  const amounts = Object.values(pricing).map((entry) => entry.amount);
  const low = Math.min(...amounts);
  const high = Math.max(...amounts);
  const span = low === high ? `${low}` : `${low}–${high}`;
  return `${span} ${PRICE_CURRENCY}/t`;
}

/**
 * Where the business sells: retail delivery around the warehouse first (the
 * brief's list), then the countries the wholesale trucks go to.
 */
const AREA_SERVED: Node[] = [
  { '@type': 'City', name: 'Tallinn' },
  { '@type': 'City', name: 'Maardu' },
  { '@type': 'AdministrativeArea', name: 'Viimsi vald' },
  { '@type': 'AdministrativeArea', name: 'Rae vald' },
  { '@type': 'AdministrativeArea', name: 'Jõelähtme vald' },
  { '@type': 'AdministrativeArea', name: 'Harju maakond' },
  { '@type': 'Country', name: 'Estonia' },
  { '@type': 'Country', name: 'Latvia' },
  { '@type': 'Country', name: 'Lithuania' },
  { '@type': 'Country', name: 'Poland' },
  { '@type': 'Country', name: 'Italy' },
  { '@type': 'Place', name: 'European Union' },
];

/** Other pages that are this business: social profiles, then registry entries. */
const sameAs = [...socialLinks.map((link) => link.url), ...siteConfig.profiles];

interface BusinessOptions {
  /** Description of the business, the same on every page of a locale. */
  description: string;
  imageUrl: string;
  logoUrl: string;
  /** All four products — home pages only, where all four are shown priced. */
  catalogue: SchemaProduct[];
  offerCatalogName: string;
}

function buildBusiness(options: BusinessOptions): Node {
  const { address, openingHours } = siteConfig;

  return {
    '@type': ['Store', 'WholesaleStore'],
    '@id': ORGANIZATION_ID,

    // The legal entity (owner, 02.12.2026); the brand "KR Wood" is the
    // alternateName, and the WebSite node names the site "KR Wood".
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    legalName: siteConfig.legalName,
    description: options.description,
    url: `${siteConfig.url}/`,
    logo: { '@type': 'ImageObject', url: options.logoUrl },
    image: options.imageUrl,

    email: siteConfig.email,
    telephone: siteConfig.phone,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: siteConfig.phone,
        email: siteConfig.email,
        // Every language the site is published in — see src/i18n/ui.ts.
        availableLanguage: Object.values(languageTags),
      },
    ],

    // The brief gives the KMKR number as the tax ID; the registry code stays
    // in `identifier`, where it is labelled for what it is.
    vatID: siteConfig.vatNumber,
    taxID: siteConfig.vatNumber,
    identifier: [
      {
        '@type': 'PropertyValue',
        name: 'Estonian commercial register code',
        propertyID: 'EE-registrikood',
        value: siteConfig.registryCode,
      },
      {
        '@type': 'PropertyValue',
        name: 'VAT identification number',
        propertyID: 'VAT',
        value: siteConfig.vatNumber,
      },
    ],

    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.locality,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.countryCode,
    },
    ...(siteConfig.geo !== null
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: siteConfig.geo.latitude,
            longitude: siteConfig.geo.longitude,
          },
        }
      : {}),
    hasMap: mapUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [...openingHours.days],
        opens: openingHours.opens,
        closes: openingHours.closes,
      },
    ],
    areaServed: AREA_SERVED,
    priceRange: buildPriceRange(),

    // Every catalogue entry is a priced Offer wrapping a Product that carries
    // its own priced Offer, so neither node is ever missing `offers` or
    // `price` however a consumer walks the graph.
    ...(options.catalogue.length > 0
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: options.offerCatalogName,
            itemListElement: options.catalogue.map((product) => ({
              ...buildOffer(product.key, product.url),
              itemOffered: buildProduct(product),
            })),
          },
        }
      : {}),

    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export interface Crumb {
  name: string;
  /** Absolute URL. */
  url: string;
}

export interface PageGraphOptions extends BusinessOptions {
  /** Absolute canonical URL; undefined on noindex pages, which get the business only. */
  canonical?: string;
  /** BCP 47 tag of the page. */
  locale: string;
  /** The page's <title> and meta description, filled. */
  title: string;
  pageDescription: string;
  /** The page's preview image. */
  pageImageUrl: string;
  /** The product a product page is about. */
  product?: SchemaProduct;
  /** Breadcrumb trail, home first; product pages only. */
  breadcrumb?: Crumb[];
  /** The page's visible FAQ, word for word. */
  faq?: FaqEntry[];
}

/** The whole JSON-LD of a page: one `@context`, one `@graph`. */
export function buildPageGraph(options: PageGraphOptions): Node {
  const graph: Node[] = [buildBusiness(options)];
  const { canonical } = options;

  if (canonical !== undefined) {
    const pageId = `${canonical}#webpage`;
    const breadcrumbId = `${canonical}#breadcrumb`;
    const crumbs = options.breadcrumb ?? [];

    graph.push({
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${siteConfig.url}/`,
      name: siteConfig.name,
      alternateName: siteConfig.legalName,
      publisher: { '@id': ORGANIZATION_ID },
      inLanguage: Object.values(languageTags),
    });

    graph.push({
      '@type': 'WebPage',
      '@id': pageId,
      url: canonical,
      name: options.title,
      description: options.pageDescription,
      inLanguage: options.locale,
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORGANIZATION_ID },
      primaryImageOfPage: { '@type': 'ImageObject', url: options.pageImageUrl },
      ...(options.product !== undefined
        ? { mainEntity: { '@id': PRODUCT_IDS[options.product.key] } }
        : { about: { '@id': ORGANIZATION_ID } }),
      ...(crumbs.length > 1 ? { breadcrumb: { '@id': breadcrumbId } } : {}),
    });

    if (crumbs.length > 1) {
      graph.push({
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      });
    }

    if (options.product !== undefined) graph.push(buildProduct(options.product));

    if (options.faq !== undefined && options.faq.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        isPartOf: { '@id': pageId },
        inLanguage: options.locale,
        mainEntity: options.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      });
    }
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
