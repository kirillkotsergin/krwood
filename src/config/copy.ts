/**
 * Values for the `{placeholders}` in the dictionary copy.
 *
 * Every figure a sentence quotes — a price, a pack size, a spec value, the
 * address — comes from here, and this file takes them from config and from
 * the spec values the tables show. So a title, a TL;DR, an FAQ answer and the
 * table beside them cannot disagree. Pass the values to `fillPlaceholders`.
 *
 * `{product}` (in WhatsApp and order messages) and the calculator's `{n}`,
 * `{quantity}`, `{format}` and `{weight}` are filled by their own components.
 */

import { useTranslations, fillPlaceholders, type Lang } from '../i18n/utils';
import {
  pricing,
  formatPrice,
  formatPriceWithCents,
  vatSentence,
  VAT_PERCENT,
  WHOLESALE_MIN_TONS,
  type ProductKey,
} from './pricing';
import { packFigures } from './packs';
import { siteConfig } from './site';
import { ashValue } from './peatAsh';

/** A price in the locale's style, with cents only when there are any. */
export function formatAmount(amount: number, lang: Lang): string {
  return Number.isInteger(amount) ? formatPrice(amount, lang) : formatPriceWithCents(amount, lang);
}

/** The price of `kg` kilograms at a product's tonne price. */
export function packPrice(product: ProductKey, kg: number): number {
  return Math.round((pricing[product].amount * kg) / 10) / 100;
}

/**
 * All placeholder values for a page in `lang`.
 *
 * `product` picks whose price and spec figures `{price}`, `{calorific}`,
 * `{ash}`, `{moisture}` and `{packaging}` stand for; without one (the home
 * page, privacy) they are the wood pellets'.
 */
export function copyValues(lang: Lang, product: ProductKey = 'pellet6mm'): Record<string, string> {
  const t = useTranslations(lang);
  const packs = packFigures(t);

  const pellets = {
    calorific: t('specs.value.calorific'),
    ash: t('specs.value.ash'),
    moisture: t('specs.value.moisture'),
    packaging: `${t('packaging.bags.spec1')} (${t('packaging.bags.spec2')}), ${t('packaging.bigbag.title')}`,
  };
  const figures: Record<ProductKey, typeof pellets> = {
    pellet6mm: pellets,
    pellet8mm: pellets,
    ligninPellets: {
      calorific: t('lignin.value.calorific'),
      ash: t('lignin.value.ash'),
      moisture: t('lignin.value.moisture'),
      packaging: t('lignin.value.packaging'),
    },
    peatBriquettes: {
      calorific: t('peat.value.calorific'),
      // Peat has no fuel-ash figure; no peat copy quotes {ash}.
      ash: '',
      moisture: t('peat.value.moisture'),
      packaging: t('peat.value.packaging'),
    },
  };

  return {
    // --- Price --------------------------------------------------------------
    price: formatPrice(pricing[product].amount, lang),
    price6: formatPrice(pricing.pellet6mm.amount, lang),
    price8: formatPrice(pricing.pellet8mm.amount, lang),
    perTon: t('price.perTon'),
    vat: String(VAT_PERCENT),
    vatNote: vatSentence(t),
    min: String(WHOLESALE_MIN_TONS),
    // Per-pack prices: the tonne price × the pack's weight.
    palletPrice: formatAmount(packPrice(product, packs.palletKg), lang),
    bigBagPrice: formatAmount(packPrice(product, packs.bigBagKg), lang),
    peatPalletPrice: formatAmount(packPrice('peatBriquettes', packs.peatPalletKg), lang),

    // --- Packs --------------------------------------------------------------
    bags: packs.bagsText,
    bagKg: String(packs.bagKg),
    palletKg: String(packs.palletKg),
    bigBagKg: String(packs.bigBagKg),
    packs: packs.peatPacksText,
    peatPalletKg: String(packs.peatPalletKg),

    // --- Where and when ----------------------------------------------------
    street: siteConfig.address.street,
    hours: t('contact.info.hoursValue'),

    // --- This product's figures ---------------------------------------------
    ...figures[product],

    // --- Figures other products' copy compares against ------------------------
    pelletCalorific: pellets.calorific,
    pelletAsh: pellets.ash,
    woodCalorific: t('peat.value.woodCalorific'),
    gas: t('peat.value.gas'),
    equiv: t('peat.value.equiv'),
    burn: t('peat.value.burn'),
    calcium: ashValue('peat.ash.row.calcium', lang),
    ph: ashValue('peat.ash.row.ph', lang),
  };
}

export type OrderFormatId = 'bags' | 'bigbag' | 'pallet' | 'tons';

export interface OrderFormat {
  id: OrderFormatId;
  /** "Alus 975 kg (65 kotti × 15 kg)" — filled. */
  label: string;
  /** Net weight of one unit, kg. */
  kg: number;
  /** The unit's price at the retail tonne price, VAT included. */
  amount: number;
}

/**
 * The packs a product is sold in, with the price of one — the order card's
 * price list and the order form's "pack" choices. `withTons` adds "by the
 * tonne", which the form offers for quantities above a few packs.
 */
export function orderFormats(lang: Lang, product: ProductKey, withTons = false): OrderFormat[] {
  const t = useTranslations(lang);
  const packs = packFigures(t);
  const values = copyValues(lang, product);
  const unit = (id: OrderFormatId, key: Parameters<typeof t>[0], kg: number): OrderFormat => ({
    id,
    label: fillPlaceholders(t(key), values),
    kg,
    amount: packPrice(product, kg),
  });

  const formats: OrderFormat[] =
    product === 'peatBriquettes'
      ? [unit('pallet', 'order.format.pallet', packs.peatPalletKg)]
      : product === 'ligninPellets'
        ? [unit('bigbag', 'order.format.bigbag', packs.bigBagKg)]
        : [unit('bags', 'order.format.bags', packs.palletKg), unit('bigbag', 'order.format.bigbag', packs.bigBagKg)];

  return withTons ? [...formats, unit('tons', 'order.format.tons', 1000)] : formats;
}
