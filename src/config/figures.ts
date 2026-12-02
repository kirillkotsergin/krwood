/**
 * Numeric figures behind the visual scales and the order calculator.
 *
 * They are **read from the dictionary values the spec tables already show**
 * ("≥ 4,9 kWh/kg", "≤ 0,5 %"), not typed in a second time, so a bar, a
 * calculator result and the table beside it cannot disagree. Change a figure
 * in src/i18n/ui.ts and every scale follows.
 */

import type { TranslationKey } from '../i18n/ui';

type Translate = (key: TranslationKey) => string;

/** First number in a localised string: "≥ 4,9 kWh/kg" -> 4.9, "≤ 3 %" -> 3. */
export function numberIn(text: string): number {
  const match = text.match(/\d+(?:[.,]\d+)?/);
  if (match === null) throw new Error(`No number in "${text}"`);
  return Number(match[0].replace(',', '.'));
}

/** Net calorific value, kWh per kg, as the product cards state it. */
export function calorificFigures(t: Translate) {
  return {
    pellet: numberIn(t('specs.value.calorific')),
    lignin: numberIn(t('lignin.value.calorific')),
    peat: numberIn(t('peat.value.calorific')),
  };
}

/** Ash content, per cent of the fuel. Peat has no fuel-ash figure to show. */
export function ashFigures(t: Translate) {
  return {
    pellet: numberIn(t('specs.value.ash')),
    lignin: numberIn(t('lignin.value.ash')),
  };
}

/** Bar width in per cent, never below a visible sliver. */
export function barWidth(value: number, max: number): number {
  return Math.max(4, Math.round((value / max) * 100));
}

/** A localised figure with the page language's decimal mark: 4.9 -> "4,9". */
export function formatNumber(value: number, lang: string, digits?: number): string {
  const text = digits === undefined ? String(value) : value.toFixed(digits);
  return lang === 'en' ? text : text.replace('.', ',');
}
