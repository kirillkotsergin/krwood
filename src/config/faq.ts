/**
 * The FAQ of every page that has one — one list for the visible accordion
 * and for the `FAQPage` node in the JSON-LD, so the two are word for word the
 * same (Google's rule, and the owner's brief of 11.12.2026).
 *
 * Questions and answers are filled with `copyValues`, so a figure in an
 * answer is the figure in the price card and the spec table.
 *
 * A language may leave a slot empty ('' for both the question and the answer):
 * the Russian pages, written from the brief, have fewer questions than the
 * others. A slot with only one of the two filled is a mistake and stops the
 * build.
 */

import { useTranslations, fillPlaceholders, type Lang, type TranslationKey } from '../i18n/utils';
import { copyValues } from './copy';
import type { ProductKey } from './pricing';

export interface FaqEntry {
  question: string;
  answer: string;
  /** Topic chip id; only the home page FAQ has topics. */
  topic?: string;
}

/** Pages with an FAQ: the home page and the four product pages. */
export type FaqPage = 'home' | ProductKey;

interface FaqSpec {
  /** Key prefix: `${prefix}q1`, `${prefix}a1`, … */
  prefix: string;
  /** Slot numbers in the order the page shows them. */
  order: readonly number[];
  topics?: readonly string[];
}

const SPECS: Record<FaqPage, FaqSpec> = {
  home: {
    prefix: 'faq.',
    order: [1, 2, 3, 4, 5, 6, 7],
    topics: ['products', 'products', 'price', 'price', 'storage', 'delivery', 'products'],
  },
  pellet6mm: { prefix: 'pellet6.faq.', order: [1, 2, 3, 4, 5, 6] },
  pellet8mm: { prefix: 'pellet8.faq.', order: [1, 2, 3, 4, 5] },
  ligninPellets: { prefix: 'lignin.faq.', order: [1, 2, 3, 4, 5, 6, 7] },
  // Packing (q8) sits next to the price question (q5): they are asked together.
  peatBriquettes: { prefix: 'peat.faq.', order: [1, 2, 3, 4, 5, 8, 6, 7] },
};

/** Topic chip ids of the home page FAQ, in the order the chips show. */
export const FAQ_TOPICS = ['products', 'price', 'storage', 'delivery'] as const;

export function faqEntries(page: FaqPage, lang: Lang): FaqEntry[] {
  const t = useTranslations(lang);
  const values = copyValues(lang, page === 'home' ? undefined : page);
  const spec = SPECS[page];
  const entries: FaqEntry[] = [];

  spec.order.forEach((n, index) => {
    const qKey = `${spec.prefix}q${n}` as TranslationKey;
    const aKey = `${spec.prefix}a${n}` as TranslationKey;
    const question = t(qKey);
    const answer = t(aKey);

    if (question === undefined || answer === undefined) {
      throw new Error(`faq.ts: ${qKey} / ${aKey} missing in ${lang}`);
    }
    if ((question === '') !== (answer === '')) {
      throw new Error(`faq.ts: ${qKey} and ${aKey} in ${lang} — one is empty, the other is not`);
    }
    if (question === '') return;

    entries.push({
      question: fillPlaceholders(question, values),
      answer: fillPlaceholders(answer, values),
      ...(spec.topics !== undefined ? { topic: spec.topics[index] } : {}),
    });
  });

  return entries;
}
