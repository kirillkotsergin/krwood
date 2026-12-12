/**
 * Product prices — the single source of truth.
 *
 * Both the visible price on the page and the Schema.org `Offer` in the
 * JSON-LD are built from this file, so the two cannot drift apart. Editing an
 * amount here updates the product cards, the lignin pellets page and the
 * structured data together, in every locale.
 *
 * Prices are **per metric tonne**, quoted in euros, and are **retail prices**:
 * they apply from one pallet or one Big Bag (owner's brief, 11.12.2026). From
 * WHOLESALE_MIN_TONS — a full truck, see `packaging.delivery.spec3` in
 * src/i18n/ui.ts — the price is quoted on request and is not published.
 *
 * A pallet of wood pellets is 975 kg (65 bags × 15 kg), so its price is the
 * tonne price × 0.975; a Big Bag and a pallet of peat briquettes weigh 1000 kg,
 * so theirs is the tonne price. See src/config/packs.ts and copy.ts.
 */

import type { Lang, TranslationKey } from '../i18n/ui';
import { siteConfig } from './site';

/** ISO 4217. Emitted as `priceCurrency` in every Offer. */
export const PRICE_CURRENCY = 'EUR';

/**
 * UN/CEFACT Common Code for the unit a price applies to.
 * `TNE` is the metric tonne — the unit Schema.org consumers expect here.
 */
export const PRICE_UNIT_CODE = 'TNE';

/**
 * Estonian standard VAT (käibemaks), as a percentage. 24% since 1 July 2025.
 *
 * Every amount in `pricing` below is **VAT-inclusive**, which is stated to
 * the visitor next to the price and to consumers of the structured data as
 * `priceSpecification.valueAddedTaxIncluded`. Leaving that unsaid on a
 * published price is what makes it ambiguous, so both must always agree.
 */
export const VAT_PERCENT = 24;
export const PRICES_INCLUDE_VAT = true;

export interface ProductPricing {
  /** Retail price in whole euros, per `PRICE_UNIT_CODE`, including VAT. */
  amount: number;
}

/**
 * From this many tonnes (a full truck) the price is wholesale, on request.
 * The same threshold for every product; quoted in the copy as {min}.
 */
export const WHOLESALE_MIN_TONS = 24;

/**
 * Last day the published prices are promised for — emitted as the Offer's
 * `priceValidUntil` (owner's brief, 11.12.2026). Only while it is still in the
 * future at build time: an expired date is worse than none. `check:pricing`
 * warns when fewer than 30 days are left.
 */
export const PRICE_VALID_UNTIL = '2027-04-30';

/** `PRICE_VALID_UNTIL`, or undefined once that day has passed. */
export function priceValidUntil(now: Date = new Date()): string | undefined {
  return new Date(`${PRICE_VALID_UNTIL}T23:59:59Z`) > now ? PRICE_VALID_UNTIL : undefined;
}

/** Every product that has a published price. */
export type ProductKey = 'pellet6mm' | 'pellet8mm' | 'ligninPellets' | 'peatBriquettes';

export const pricing: Record<ProductKey, ProductPricing> = {
  pellet6mm: { amount: 400 },
  pellet8mm: { amount: 400 },
  ligninPellets: { amount: 390 },
  // The owner's price, 11.12.2026 — one pallet, 96 packs, 1000 kg.
  peatBriquettes: { amount: 390 },
};

/** What the retail price applies from, per product: the smallest unit sold. */
export const RETAIL_NOTE: Record<ProductKey, TranslationKey> = {
  pellet6mm: 'price.retail.palletOrBigbag',
  pellet8mm: 'price.retail.palletOrBigbag',
  ligninPellets: 'price.retail.bigbag',
  peatBriquettes: 'price.retail.pallet',
};

/** Products in the order the site lists them. */
export const PRODUCT_KEYS: readonly ProductKey[] = ['pellet6mm', 'pellet8mm', 'ligninPellets', 'peatBriquettes'];

/**
 * Stable, locale-independent Schema.org node ids, so the product listed in
 * the business's `hasOfferCatalog` and the product described on its own page
 * are recognised as one entity rather than two.
 */
export const PRODUCT_IDS: Record<ProductKey, string> = {
  pellet6mm: `${siteConfig.url}/#product-pellet-6mm`,
  pellet8mm: `${siteConfig.url}/#product-pellet-8mm`,
  ligninPellets: `${siteConfig.url}/#product-lignin-pellets`,
  peatBriquettes: `${siteConfig.url}/#product-peat-briquettes`,
};

/**
 * Formats an amount for display, with the euro sign where that locale puts it.
 *
 *   formatPrice(400, 'en') -> '€400'
 *   formatPrice(400, 'et') -> '400 €'   (non-breaking space)
 *
 * Written out rather than delegated to `Intl.NumberFormat` so the output is
 * identical regardless of the ICU data available to the build.
 */
export function formatPrice(amount: number, lang: Lang): string {
  return lang === 'en' ? `€${amount}` : `${amount} €`;
}

/**
 * The VAT position as a sentence for running text, e.g. an FAQ answer:
 * "Includes 24% Estonian VAT." Empty when prices exclude VAT, so a caller
 * never states an inclusion that is not true.
 */
export function vatSentence(t: (key: TranslationKey) => string): string {
  return PRICES_INCLUDE_VAT ? `${t('price.vatIncluded').replace('{vat}', String(VAT_PERCENT))}.` : '';
}

/**
 * Locales that show the price excluding VAT beneath the gross price: the
 * export markets, whose business buyers compare prices net. Estonian keeps
 * the gross price alone.
 */
export const NET_PRICE_LOCALES: readonly Lang[] = ['en', 'pl', 'it'];

/** Whether this locale shows a net price at all. Never, if prices exclude VAT already. */
export function showsNetPrice(lang: Lang): boolean {
  return PRICES_INCLUDE_VAT && NET_PRICE_LOCALES.includes(lang);
}

/**
 * The amount excluding VAT, rounded to the cent: gross / (1 + VAT).
 *
 *   netAmount(400) -> 322.58
 *   netAmount(390) -> 314.52   (314.516…, rounded half up)
 */
export function netAmount(gross: number): number {
  return Math.round((gross / (1 + VAT_PERCENT / 100)) * 100) / 100;
}

/**
 * Like formatPrice, with cents and the locale's decimal separator.
 *
 *   formatPriceWithCents(322.58, 'en') -> '€322.58'
 *   formatPriceWithCents(322.58, 'pl') -> '322,58 €'   (non-breaking space)
 */
export function formatPriceWithCents(amount: number, lang: Lang): string {
  const fixed = amount.toFixed(2);
  return lang === 'en' ? `€${fixed}` : `${fixed.replace('.', ',')} €`;
}
