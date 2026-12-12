/**
 * /llms.txt and /llms-full.txt — the company, its four products, prices,
 * delivery and every page, as plain text for AI assistants and crawlers
 * (format: https://llmstxt.org; owner's brief, 11.12.2026, block 6).
 *
 * Written in Estonian, Russian and English, the languages of the market the
 * warehouse serves and the one these tools read best. Nothing here is typed by
 * hand: every line is a dictionary value or a config figure, the same ones the
 * pages show, so neither file can state a price, a spec or an answer the site
 * does not. Polish and Italian pages are linked at the end.
 *
 *   llms.txt       company, pickup and delivery, the price list, the pages
 *   llms-full.txt  the same, plus each product's short answer, full spec
 *                  table, where it fits and does not, and every FAQ answer
 */

import { useTranslations, routePath, fillPlaceholders, type Lang } from '../i18n/utils';
import { languages, defaultLang } from '../i18n/ui';
import { siteConfig, formatAddress } from './site';
import { pricing, formatPrice, VAT_PERCENT, WHOLESALE_MIN_TONS, PRODUCT_KEYS, RETAIL_NOTE, type ProductKey } from './pricing';
import { copyValues, orderFormats, formatAmount } from './copy';
import { faqEntries } from './faq';
import { PRODUCT_NAME, PRODUCT_USE, productSpecRows } from './products';
import { peatAsh, formatAshValue } from './peatAsh';

/** The languages the files are written in, in the order they appear. */
export const LLMS_LANGS: readonly Lang[] = ['et', 'ru', 'en'];

const abs = (path: string) => new URL(path, siteConfig.url).href;

/** Each product page's short answer and limits, by product. */
const ANSWER: Record<ProductKey, Parameters<ReturnType<typeof useTranslations>>[0]> = {
  pellet6mm: 'pellet6.answer.text',
  pellet8mm: 'pellet8.answer.text',
  ligninPellets: 'lignin.answer.text',
  peatBriquettes: 'peat.answer.text',
};

function limits(product: ProductKey, t: ReturnType<typeof useTranslations>, values: Record<string, string>): string[] {
  switch (product) {
    case 'pellet6mm':
      return [t('pellet6.limit.i1'), t('fit.limit.woodStoves')];
    case 'pellet8mm':
      return [t('pellet8.limit.i1'), t('fit.limit.woodStoves')];
    case 'ligninPellets':
      return [t('lignin.limit.i1'), fillPlaceholders(t('lignin.limit.i2'), values)];
    case 'peatBriquettes':
      return [t('peat.limit.i1')];
  }
}

function section(lang: Lang, full: boolean): string {
  const t = useTranslations(lang);
  const values = copyValues(lang);
  const fill = (text: string) => fillPlaceholders(text, values);
  const out: string[] = [];

  out.push(`## ${languages[lang]} (${lang})`, '');
  out.push(`> ${fill(t('meta.description'))}`, '');

  // --- Company --------------------------------------------------------------
  out.push(`### ${t('contact.info.title')}`, '');
  out.push(
    `- ${t('contact.info.company')}: ${siteConfig.legalName} (${siteConfig.name})`,
    `- ${t('contact.info.regCode')}: ${siteConfig.registryCode}`,
    `- ${t('contact.info.vat')}: ${siteConfig.vatNumber}`,
    `- ${t('contact.info.address')}: ${formatAddress(t('contact.info.country'))} — ${t('contact.warehouse.title')}`,
    `- ${t('contact.info.hours')}: ${t('contact.info.hoursValue')}`,
    `- ${t('contact.info.phone')} / WhatsApp: ${siteConfig.phone}`,
    `- ${t('contact.info.email')}: ${siteConfig.email}`,
    '',
  );

  // --- Pickup and delivery --------------------------------------------------
  out.push(`### ${t('local.title')}`, '');
  out.push(
    `- ${t('local.pickup.title')}: ${fill(t('local.pickup.text'))}`,
    `- ${t('local.delivery.title')}: ${fill(t('local.delivery.text'))}`,
    `- ${t('local.wholesale.title')}: ${fill(t('local.wholesale.text'))}`,
    '',
  );

  // --- Price list -----------------------------------------------------------
  out.push(`### ${t('specs.eyebrow')} — ${t('price.label')}`, '');
  for (const product of PRODUCT_KEYS) {
    const own = copyValues(lang, product);
    const packs = orderFormats(lang, product)
      .map((format) => `${format.label}: ${formatAmount(format.amount, lang)}`)
      .join('; ');
    out.push(
      `- [${t(PRODUCT_NAME[product])}](${abs(routePath(product, lang))}): ${formatPrice(pricing[product].amount, lang)} ${t('price.perTon')}, ${t('price.vatIncluded').replace('{vat}', String(VAT_PERCENT))}. ${t(RETAIL_NOTE[product])} — ${packs}. ${fillPlaceholders(t('price.wholesaleNote'), own)}.`,
    );
  }
  out.push('');

  // --- Products in full -----------------------------------------------------
  if (full) {
    for (const product of PRODUCT_KEYS) {
      const own = copyValues(lang, product);
      out.push(`### ${t(PRODUCT_NAME[product])}`, '');
      out.push(fillPlaceholders(t(ANSWER[product]), own), '');
      for (const row of productSpecRows(product, t)) out.push(`- ${row.label}: ${row.value}`);
      out.push(
        `- ${t('specs.row.retailPrice')}: ${fillPlaceholders(t('specs.value.retail'), own)}`,
        `- ${t('specs.row.wholesalePrice')}: ${fillPlaceholders(t('specs.value.wholesale'), own)}`,
        `- ${t('fit.yes')}: ${t(PRODUCT_USE[product])}`,
        `- ${t('fit.no')}: ${limits(product, t, own).join('; ')}`,
      );
      if (product === 'peatBriquettes') {
        out.push(
          `- ${t('peat.row.equiv')}: ${own.equiv} ${t('peat.equiv.to')}`,
          `- ${t('peat.ash.table.title')}: ${peatAsh.map((row) => `${t(row.label)} ${formatAshValue(row, lang)}`).join('; ')}`,
        );
      }
      out.push(`- URL: ${abs(routePath(product, lang))}`, '');

      out.push(`#### FAQ`, '');
      for (const entry of faqEntries(product, lang)) out.push(`**${entry.question}**`, entry.answer, '');
    }

    out.push(`### ${fill(t('faq.title'))}`, '');
    for (const entry of faqEntries('home', lang)) out.push(`**${entry.question}**`, entry.answer, '');
  }

  // --- Pages ----------------------------------------------------------------
  out.push(`### ${t('footer.navTitle')}`, '');
  out.push(`- [${t('breadcrumb.home')}](${abs(routePath('home', lang))})`);
  for (const product of PRODUCT_KEYS) out.push(`- [${t(PRODUCT_NAME[product])}](${abs(routePath(product, lang))})`);
  out.push(`- [${t('footer.privacy')}](${abs(routePath('privacy', lang))})`, '');

  return out.join('\n');
}

export function buildLlms(full: boolean): string {
  const t = useTranslations('en');
  const others = (Object.keys(languages) as Lang[])
    .filter((lang) => !LLMS_LANGS.includes(lang))
    .map(
      (lang) =>
        `- ${languages[lang]}: ${[routePath('home', lang), ...PRODUCT_KEYS.map((key) => routePath(key, lang))].map(abs).join(' · ')}`,
    );

  return [
    `# ${siteConfig.name} (${siteConfig.legalName}) — wood pellets, lignin pellets and peat briquettes, Loo / Tallinn, Estonia`,
    '',
    `> ${fillPlaceholders(t('meta.description'), copyValues('en'))} Retail prices from 1 pallet or Big Bag, ${VAT_PERCENT}% Estonian VAT included; wholesale from ${WHOLESALE_MIN_TONS} t on request.`,
    '',
    `Generated from the same data as ${siteConfig.domain}, so every figure below matches the website. Sections: ${LLMS_LANGS.map((lang) => languages[lang]).join(', ')}.${full ? '' : ` Full version with specifications and FAQ: ${abs('/llms-full.txt')}`}`,
    '',
    ...LLMS_LANGS.map((lang) => section(lang, full)),
    '## Other languages',
    '',
    ...others,
    `- Default language: ${languages[defaultLang]} (${abs('/')})`,
    '',
  ].join('\n');
}
