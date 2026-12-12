/**
 * Pack sizes — read from the dictionary values the packaging section and the
 * spec tables already show ("65 kotti × 15 kg", "975 kg alusel",
 * "96 pakki, kokku 1000 kg"), not typed in a second time.
 *
 * Used by the calculator, the order form, the per-pack prices and every
 * sentence that quotes a pack ({bags}, {bagKg}, {palletKg}, …). The build stops
 * when a figure cannot be read or the figures contradict each other, so a typo
 * in one language cannot publish a wrong pallet weight.
 */

import type { TranslationKey } from '../i18n/ui';

type Translate = (key: TranslationKey) => string;

/** Every number in a localised string: "65 kotti × 15 kg" -> [65, 15]. */
export function numbersIn(text: string): number[] {
  return (text.match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => Number(n.replace(',', '.')));
}

export interface PackFigures {
  /** Bags of wood pellets on one pallet, e.g. 65. */
  bags: number;
  /** "65 kotti" — the count with its localised noun, for running text. */
  bagsText: string;
  /** Weight of one bag, kg. */
  bagKg: number;
  /** Net weight of a pallet of bags, kg. */
  palletKg: number;
  /** Weight of a Big Bag (wood and lignin pellets), kg. */
  bigBagKg: number;
  /** Packs of peat briquettes on one pallet, e.g. 96. */
  peatPacks: number;
  /** "96 pakki" — the count with its localised noun. */
  peatPacksText: string;
  /** Net weight of a pallet of peat briquettes, kg. */
  peatPalletKg: number;
}

function read(t: Translate, key: TranslationKey, count: number): number[] {
  const numbers = numbersIn(t(key));
  if (numbers.length < count) throw new Error(`packs.ts: expected ${count} number(s) in ${key}: "${t(key)}"`);
  return numbers;
}

export function packFigures(t: Translate): PackFigures {
  const [bags, bagKg] = read(t, 'packaging.bags.spec1', 2);
  const [palletKg] = read(t, 'packaging.bags.spec2', 1);
  const [bigBagKg] = read(t, 'packaging.bigbag.title', 1);
  const [ligninBigBagKg] = read(t, 'lignin.value.packaging', 1);
  const [peatPacks, peatPalletKg] = read(t, 'peat.value.packaging', 2);
  const [peatPalletWeight] = read(t, 'peat.value.palletWeight', 1);

  if (bags * bagKg !== palletKg) {
    throw new Error(`packs.ts: ${bags} × ${bagKg} kg is not the ${palletKg} kg pallet in packaging.bags.*`);
  }
  if (ligninBigBagKg !== bigBagKg) {
    throw new Error(`packs.ts: the lignin Big Bag (${ligninBigBagKg} kg) differs from the pellet Big Bag (${bigBagKg} kg)`);
  }
  if (peatPalletWeight !== peatPalletKg) {
    throw new Error(`packs.ts: peat.value.palletWeight (${peatPalletWeight}) differs from peat.value.packaging (${peatPalletKg})`);
  }

  return {
    bags,
    bagsText: t('packaging.bags.spec1').split('×')[0].trim(),
    bagKg,
    palletKg,
    bigBagKg,
    peatPacks,
    peatPacksText: t('peat.value.packaging').split(',')[0].trim(),
    peatPalletKg,
  };
}
