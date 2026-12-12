/**
 * The four products, as every part of the site names and describes them:
 * the cards, the comparison table, the order form, the breadcrumbs and the
 * `Product` nodes of the JSON-LD.
 *
 * A product's route key (src/i18n/routes.ts) is its pricing key, so
 * `routePath(product, lang)` is the product's own page.
 *
 * Names are the card titles ("Puidupelletid 6 mm"), never the H1s: an H1 may
 * carry a tail such as "— для котлов и котельных", which a breadcrumb or a
 * table cell should not.
 */

import type { TranslationKey } from '../i18n/ui';
import type { ProductKey } from './pricing';
import { pelletSpecRows, pelletPackagingRow, ligninSpecRows, peatSpecRows, type SpecRow } from './specs';

type Translate = (key: TranslationKey) => string;

export const PRODUCT_NAME: Record<ProductKey, TranslationKey> = {
  pellet6mm: 'specs.d6.title',
  pellet8mm: 'specs.d8.title',
  ligninPellets: 'specs.lignin.title',
  peatBriquettes: 'nav.peat',
};

/** Short names for menus and narrow table cells. */
export const PRODUCT_NAV: Record<ProductKey, TranslationKey> = {
  pellet6mm: 'nav.pellet6',
  pellet8mm: 'nav.pellet8',
  ligninPellets: 'nav.lignin',
  peatBriquettes: 'nav.peat',
};

/** Schema.org `category`, localised. */
export const PRODUCT_CATEGORY: Record<ProductKey, TranslationKey> = {
  pellet6mm: 'category.woodPellets',
  pellet8mm: 'category.woodPellets',
  ligninPellets: 'nav.lignin',
  peatBriquettes: 'nav.peat',
};

/** The product page's <title> and meta description (with placeholders). */
export const PRODUCT_META: Record<ProductKey, { title: TranslationKey; description: TranslationKey }> = {
  pellet6mm: { title: 'pellet6.meta.title', description: 'pellet6.meta.description' },
  pellet8mm: { title: 'pellet8.meta.title', description: 'pellet8.meta.description' },
  ligninPellets: { title: 'lignin.meta.title', description: 'lignin.meta.description' },
  peatBriquettes: { title: 'peat.meta.title', description: 'peat.meta.description' },
};

/** Which use-list a product's "for which equipment" cell reads. */
export const PRODUCT_USE: Record<ProductKey, TranslationKey> = {
  pellet6mm: 'compare.use.pellet6',
  pellet8mm: 'compare.use.pellet8',
  ligninPellets: 'compare.use.lignin',
  peatBriquettes: 'compare.use.peat',
};

/** Only the wood pellets carry the ENplus A1 certificate. */
export const ENPLUS_CERTIFIED: Record<ProductKey, boolean> = {
  pellet6mm: true,
  pellet8mm: true,
  ligninPellets: false,
  peatBriquettes: false,
};

/** Raw material, localised. */
export function productMaterial(product: ProductKey, t: Translate): string {
  if (product === 'ligninPellets') return t('lignin.value.origin');
  if (product === 'peatBriquettes') return t('peat.value.material');
  return t('specs.value.material');
}

/**
 * The spec rows of a product — the visible spec table and `additionalProperty`
 * both start from these: diameter (pellets), packaging, then the figures.
 */
export function productSpecRows(product: ProductKey, t: Translate): SpecRow[] {
  const diameter = (value: string): SpecRow => ({ label: t('specs.row.diameter'), value });

  switch (product) {
    case 'pellet6mm':
      return [diameter(`6 ${t('unit.mm')}`), pelletPackagingRow(t), ...pelletSpecRows(t)];
    case 'pellet8mm':
      return [diameter(`8 ${t('unit.mm')}`), pelletPackagingRow(t), ...pelletSpecRows(t)];
    case 'ligninPellets':
      return [diameter(t('lignin.value.diameter')), ...ligninSpecRows(t)];
    case 'peatBriquettes':
      return peatSpecRows(t);
  }
}

/** The figures the fuel comparison table shows, per product. */
export function productFigures(product: ProductKey, t: Translate) {
  switch (product) {
    case 'pellet6mm':
    case 'pellet8mm':
      return {
        packaging: `${t('packaging.bags.spec1')}, ${t('packaging.bigbag.title')}`,
        calorific: t('specs.value.calorific'),
        ash: t('specs.value.ash'),
        moisture: t('specs.value.moisture'),
      };
    case 'ligninPellets':
      return {
        packaging: t('lignin.value.packaging'),
        calorific: t('lignin.value.calorific'),
        ash: t('lignin.value.ash'),
        moisture: t('lignin.value.moisture'),
      };
    case 'peatBriquettes':
      return {
        packaging: t('peat.value.packaging'),
        calorific: t('peat.value.calorific'),
        // No fuel-ash figure for peat: the analysis on its page is of the ash
        // itself (80.5 % mineral), not the share of ash in the fuel.
        ash: t('compare.peatAsh'),
        moisture: t('peat.value.moisture'),
      };
  }
}
