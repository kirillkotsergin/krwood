# KR Wood — krwood.ee

Marketing site for KR Wood, a wood pellet and peat briquette supplier with a
warehouse in Loo, next to Tallinn. Static build: a landing page and four
product pages in five languages (et, ru, en, pl, it) — 30 indexable pages —
deployed over SSH to Radicenter shared hosting.

**Stack:** [Astro](https://astro.build) 5 (SSG) · [Tailwind CSS](https://tailwindcss.com) 4 · TypeScript

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
```

| Script | Does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Static build into `dist/` |
| `npm run preview` | Serve `dist/` locally, exactly as it will be deployed |
| `npm run check` | Type-check `.astro` + `.ts`, **and verify no translation key is missing** |
| `npm run check:pricing` | Verify every built page prices every product, in the JSON-LD and on the page. Needs a build first |
| `npm run check:pages` | Page rules from the 2026-12 rework: unique titles, descriptions and H1s, mutual canonicals and hreflang, one `@graph` per page, FAQ = `FAQPage`, tables and llms files present. Needs a build |
| `npm run check:sitemap` | Sitemap against the built pages, both ways. Needs a build |

All three take an optional directory instead of `dist/`, so the deployed site
can be held to the same assertions after downloading it:
`npm run check:pricing -- ./downloaded-site`. `deploy.sh` runs all three on
`dist/` before anything is uploaded.

---

## Company data

All company, contact and legal details live in **`src/config/site.ts`**, and
nothing else hard-codes them. Editing that one file updates the contact
section, the footer, the `tel:` / `mailto:` links and the Schema.org JSON-LD
in `<head>` together, across all five locales.

| Field | Value |
| --- | --- |
| `legalName` | KR-Wood OÜ |
| `phone` / `phoneHref` | `+372 5258 200` / `+3725258200` |
| `email` | krwood@krwood.ee |
| `address` | Saha tee 18d, Loo, 74201, Harjumaa |
| `registryCode` | 14459624 |
| `vatNumber` | EE102060728 |
| `openingHours` | Mon–Fri 09:00–17:00 |
| `geo` | 59.430213, 24.956551 — the warehouse building, from the address register (In-ADS) |
| `profiles` | Äriregister and inforegister.ee entries — JSON-LD `sameAs` only, not in the footer |

The address register (Maa-amet In-ADS) now lists the building as **Saha põik 4**
and keeps **Saha tee 18d** as its previous address. The owner decided on
11.11.2026 to keep **Saha tee 18d** on the site. If that ever changes, edit
`address.street` here and the same address in Google Business Profile and
anywhere else it is published, so the three never disagree.

Customers can **collect from the warehouse in Loo** (owner, 11.11.2026). The
delivery card, the "where do you deliver" FAQ answer and the peat page's
closing call to action say so in every language.

**Wood pellets ship to any country**, Poland and Italy included (owner,
11.11.2026). The Polish landing page names Poland in its title, description,
delivery card and FAQ; the Italian one already led with Italy. Peat
briquettes make no export promise — the owner has not confirmed one.

Two fields are still unset and degrade gracefully:

- **`social.*`** — empty strings. The footer's social row is hidden entirely,
  so no dead links ship, and `sameAs` carries only `profiles`. Fill in the
  real profile URLs and both pick them up automatically.
- **`foundedYear`** — `null`, so the footer shows only the current year. Set it
  to a number and the copyright renders as a range (`2018–2026`).

`contact.php` delivers to `krwood@krwood.ee` and sends **from** the same
address, so SPF/DMARC pass. Confirm that mailbox exists in cPanel.

---

## Pricing

All prices live in **`src/config/pricing.ts`**. Both the price a visitor sees
and the Schema.org `Offer` in the JSON-LD are built from that one file, so the
visible price and the structured data cannot drift apart.

| Product | Price per tonne | Retail from | Pack prices shown |
| --- | --- | --- | --- |
| Wood pellets 6 mm | €400 | 1 pallet or Big Bag | pallet 975 kg €390 · Big Bag 1000 kg €400 |
| Wood pellets 8 mm | €400 | 1 pallet or Big Bag | the same |
| Lignin pellets | €390 | 1 Big Bag | Big Bag 1000 kg €390 |
| Peat briquettes | €390 | 1 pallet | pallet 1000 kg (96 packs) €390 |

**What the price means (changed 2026-12-11, owner's brief).** The listed
prices are **retail, from one pallet or Big Bag**. Wholesale starts at
`WHOLESALE_MIN_TONS` = 24 t (a full truck) and is priced **on request** — the
site shows no wholesale figure. Before this, 6 mm pellets and peat briquettes
were described as wholesale-only from 24 t; that wording, `minOrderTons` and
the `eligibleQuantity` in the markup are gone. `PriceTag.astro` prints the
VAT line, then the wholesale note.

**The "retail price from 1 pallet" label is gone (owner, 12.12.2026).**
The line under every price ("Jaehind alates 1 alusest" and its variants), the
same clause in the price FAQs and the comparison-table notes were removed in
all five languages. The meaning above stands; the site still says the
warehouse hands out and delivers from one pallet, and the Russian home page
H1 says "от 1 поддона" (from the brief). Do not bring the label back.

**Pack prices are computed, never typed:** `packPrice()` in
`src/config/copy.ts` is the tonne price × the pack weight, and the pack
weights come from the packaging copy through `src/config/packs.ts` (the build
stops if 65 × 15 ≠ 975 or the peat pallet weight disagrees with its packaging
line). The 975 kg pallet at €390 is that calculation, not a price the owner
named.

**Peat briquettes: €390 per pallet**, which is one tonne (96 packs, 1000 kg).
Price, pack count and pallet weight confirmed by the owner on 11 December 2026.

**Prices are per metric tonne.** That unit is emitted as
`priceSpecification.referenceQuantity` with `unitCode: TNE`, and `price` as
a string with two decimals (`"400.00"`), which `check:pricing` insists on.

**Prices include 24% Estonian VAT** (käibemaks, the standard rate since
1 July 2025). That is stated next to every price and mirrored in the
structured data as `priceSpecification.valueAddedTaxIncluded`, so the page
and the markup cannot say different things. Both come from `VAT_PERCENT` and
`PRICES_INCLUDE_VAT` in `src/config/pricing.ts`.

`priceValidUntil` is **2027-04-30** (`PRICE_VALID_UNTIL`). `priceValidUntil()`
drops it from the markup once that date has passed — a stale date is worse
than none — and `check:pricing` warns from 30 days before. **Confirm the
prices with the owner and move the date before then.**

### Reviews and ratings

Search Console also reports *Missing field `review`* and *Missing field
`aggregateRating`*. **These are warnings, not errors** — a `Product` needs
`offers` OR `review` OR `aggregateRating`, and `offers` is present, so the
pages are processed and indexed regardless.

They must not be cleared by inventing reviews. Google requires review
snippets to come from genuine, independently collected reviews; fabricated
ones are structured-data spam, and the penalty is a manual action that
removes *all* rich results for the site. Publishing fake consumer reviews is
also an unfair commercial practice under the EU Omnibus Directive as
implemented in Estonian law.

`src/config/reviews.ts` therefore holds the wiring and **no data**. It emits
nothing while the list is empty; add a real review and both `review` and
`aggregateRating` (averaged from the real entries) appear automatically.
`npm run check:pricing` fails if an `aggregateRating` ever claims more
ratings than there are reviews to back it.

### Adding a priced product

1. Add it to `pricing`, `PRODUCT_KEYS` and `PRODUCT_IDS` in
   `src/config/pricing.ts`; TypeScript then lists what else needs it
   (`src/config/products.ts`, `faq.ts`, `routes.ts`).
2. Add its id to `expectedProducts()` in `scripts/check-pricing.mjs`.
3. Render `<PriceTag product="yourKey" />` wherever the product is shown.
4. `npm run build && npm run check:pricing && npm run check:pages`.

### `PriceTag.astro`

One component renders every price on the site, so they all look alike:

| Prop | |
| --- | --- |
| `product` | Which `pricing` entry to show. Type-checked against `ProductKey` |
| `tone` | `wood` (default) or `forest` — matched to the card it sits in |
| `size` | `md` (default) nests inside a card; `lg` stands alone as a section centrepiece |

It also forwards `data-animate`, `style` and other div attributes, so it
participates in the scroll-reveal like any other element.

---

## SEO

Verified in the build output and live:

| | |
| --- | --- |
| hreflang | `et` / `ru` / `en` / `pl` / `it` + `x-default`, language-only (no region subtags, which would exclude speakers outside that country). Identical in the HTML and the sitemap. `x-default` is **Estonian** (`xDefaultLang` in `src/i18n/ui.ts`) since 2026-12-11, at the owner's request; it was English before |
| Canonicals | Self-referencing on all 30 indexable pages |
| Robots meta | `index, follow, max-snippet:-1, max-image-preview:large` on every indexable page — full snippets are what AI answers quote from |
| Titles | ≤60 chars, keyword-first, unique. **Exception:** the four Russian product pages carry the titles from the owner's brief word for word, 80–90 chars; Google will cut them |
| Descriptions | ≤160 chars, unique. Same exception: the Russian product descriptions are 181–189 chars, as briefed |
| Headings | Exactly one H1 per page, no skipped levels |
| `404.html` | `noindex, follow`, no canonical, no hreflang, excluded from the sitemap |
| Sitemap | `/sitemap-index.xml`, `/sitemap.xml` 301s to it. `lastmod` is when the page last **changed**, not when it was built — see below |
| Social | `og:image` is **1200×630** raster — SVG is not rendered by Facebook, LinkedIn or X. The lignin pages use a JPEG crop of their product photo (made at build time in `Layout.astro`); the rest use `public/images/og-image.png`. `og:locale:alternate` lists the other four locales |
| Icons | `favicon.svg` is the source; `favicon.ico` (16/32/48) and `apple-touch-icon.png` (180, full-bleed) are rendered from it by `node scripts/make-icons.mjs` and committed. Re-run after changing the SVG |
| Search engine verification | `google-site-verification` and Bing's `msvalidate.01` meta tags in `src/layouts/Layout.astro` |
| FAQ | Every landing and product page. The questions are chosen per page in `src/config/faq.ts` (`faqEntries()`), rendered by `Faq.astro` and emitted as the `FAQPage` node of the same page's graph, so the visible text and the markup are one list. `check:pages` fails if they differ |
| Short answers and tables | Each product page opens with a "Short answer" block (TL;DR) and has real `<table>`s: the spec table, the four-fuel comparison (`FuelTable.astro`, also on the landing pages) and, on the pellet pages, 6 mm vs 8 mm |
| `/llms.txt`, `/llms-full.txt` | Plain-text summaries for AI assistants in Estonian, Russian and English, generated at build time by `src/config/llms.ts` from the same dictionary and config as the pages. The full one adds the spec rows, fit and limits, FAQs and the page list |
| IndexNow | `scripts/indexnow.mjs` submits the **changed** URLs after each successful deploy (Bing, which also feeds ChatGPT search). The key file `public/<key>.txt` must stay in place |

### `lastmod` and IndexNow: only what changed

Stamping every URL with the build time on every deploy told search
engines that everything had changed, every time; Google stops trusting a
`lastmod` like that, and Bing asks for only changed URLs over IndexNow.

- **`lastmod`** — at build time `lastmodFor()` in `astro.config.ts` hashes
  each built page (ignoring the fingerprinted `/_astro/` names and the
  generator tag) and keeps the previous date while the hash is unchanged.
  Hashes and dates live in **`sitemap-lastmod.json`**, which the build
  rewrites when a page changes. **Commit it** with the change: without it the
  next build, on any machine, dates every page as new.
- **IndexNow** — `deploy.sh` saves the live sitemap's `lastmod`s before the
  upload (`indexnow.mjs --snapshot`), and after the deploy submits only the
  URLs that are new, have a different `lastmod`, or were removed
  (`indexnow.mjs --since`). Nothing changed → nothing is sent. If the snapshot
  cannot be taken it falls back to every URL.

### The host's AI-crawler block, and the override for it

Radicenter applies a **server-level Apache authorisation rule** that returns
403 to a curated list of AI crawlers: case-insensitive substring matches on
`gptbot`, `claudebot`, `ccbot`, `meta-externalagent` and `bytespider`, on
every path — `robots.txt` and the sitemap included. That last part is what
made it harmful: a crawler that cannot read `robots.txt` generally treats the
whole site as disallowed, so those agents were not crawling the site at all.

**It is not ModSecurity.** Disabling ModSecurity in cPanel left the 403s
completely unchanged. The rule is an authorisation directive, which is how it
was identified — a directory-level `Require` overrides it, and a ModSecurity
block could not be. `public/.htaccess` therefore opens the top of the
document root with:

```apache
<RequireAny>
  Require all granted
</RequireAny>
```

The two `Require all denied` blocks at the foot of that file are in
`<FilesMatch>` context, which is more specific, so dotfiles and source maps
stay protected. **Re-test both after touching the authorisation rules:**

```bash
# All of these must be 200
for ua in GPTBot ClaudeBot CCBot meta-externalagent Bytespider Googlebot; do
  printf '%-22s %s\n' "$ua" \
    "$(curl -sS -o /dev/null -w '%{http_code}' -A "$ua" https://krwood.ee/)"
done

# All of these must stay 403
for p in .htaccess .gitignore images/ _astro/nonexistent.css.map; do
  printf '%-34s %s\n' "/$p" \
    "$(curl -sS -o /dev/null -w '%{http_code}' "https://krwood.ee/$p")"
done
```

### Analytics

**Cloudflare Web Analytics**, **switched on** — `src/config/analytics.ts` holds
the site token. Cookieless and aggregate-only, so no consent banner is legally
required, which is why it was chosen over GA4.

#### Switching it on

1. Cloudflare dashboard → *Analytics & Logs* → *Web Analytics* → *Add a site*
   → `krwood.ee`. The snippet it shows contains
   `data-cf-beacon='{"token": "..."}'` — copy that 32-character token. The
   site does **not** need its DNS moved to Cloudflare.
2. Paste it into `cloudflareToken` in **`src/config/analytics.ts`**.
3. `npm run deploy`.

That is the whole change. The CSP already names the two Cloudflare hosts, so
there is nothing else to widen.

#### The CSP trap this avoids

`public/.htaccess` sets `default-src 'self'`. A beacon from another origin is
blocked **silently — no console error, no data, no clue why**. Any analytics
vendor needs *two* directives widened, and the second is the one people miss:

| | |
| --- | --- |
| `script-src` | the vendor's **script** host — `static.cloudflareinsights.com` |
| `connect-src` | the vendor's **beacon** host — `cloudflareinsights.com` |

They are usually different hostnames. Both are already in the policy.

Note that `connect-src` must list `'self'` explicitly now that it is
declared — it no longer inherits from `default-src`, and dropping `'self'`
would break the footer visit counter's fetch to `/counter.php`.

For the same CSP reason, **the gtag.js verification method for Search Console
will not work** — use the meta tag already in place, a DNS TXT record, or the
HTML file method.

#### The privacy policy follows the switch automatically

`privacy.s5` has two variants, and `PrivacyContent.astro` picks between them
on `analyticsEnabled`:

| Token | Section shown |
| --- | --- |
| empty | *Cookies* — "uses no tracking cookies or third-party analytics" |
| set | *Cookies and analytics* — names Cloudflare, Inc. as the processor |

This is deliberate. Stating that the site uses no third-party analytics while
a beacon loads would be a false statement in a legal notice, and stating the
opposite while the token is empty would over-disclose. Both the beacon and
the policy read the same flag, so neither can happen.

**Have the wording reviewed before relying on it** — it is accurate as to what
the site does, but it is not legal advice.

### Structured data

Since 2026-12-11 every page carries **one** `<script type="application/ld+json">`
holding one linked `@graph`, built by `buildPageGraph()` in
`src/config/schema.ts` and called once from `Layout.astro`. Nodes reference
each other by `@id`, so search engines read one entity, not six loose ones:

| Node | `@id` | Carries |
| --- | --- | --- |
| `["Store", "WholesaleStore"]` | `/#organization` | `legalName`, `vatID` / `taxID` (EE102060728), registry code in `identifier`, address with region Harju maakond, `geo` from the address register, `hasMap`, hours, `areaServed` (Tallinn, Maardu, Viimsi, Rae, Jõelähtme, Harju maakond, Estonia, Latvia, Lithuania, Poland, Italy, EU), `priceRange`, `sameAs`. `hasOfferCatalog` with all four products on the landing pages only |
| `WebSite` | `/#website` | `name` "KR Wood", `alternateName` "KR-Wood OÜ" — what Google shows as the site name |
| `WebPage` | `<url>#webpage` | The page's title, description, language, preview image; `mainEntity` → the page's `Product` on product pages, `about` → the business elsewhere |
| `BreadcrumbList` | `<url>#breadcrumb` | Product pages: Home → product, matching the visible crumbs |
| `Product` | `/#product-pellet-6mm` … | Product pages: brand, category, material, the spec rows as `additionalProperty`, `hasCertification` (ENplus® A1) on the wood pellets, a priced `Offer` |
| `FAQPage` | `<url>#faq` | The questions shown on that page |

**Why `Store` + `WholesaleStore` and not `FuelSupplier`:** the brief asked for
`FuelSupplier`, but schema.org has no such type, and an unknown type is an
error in Google's validator. Both chosen types are `LocalBusiness` subtypes,
so the node still satisfies `Organization` and `LocalBusiness`.

**Products are marked up only where they are shown.** The catalogue is on the
landing pages (they show all four prices), each product page carries its own
`Product`, privacy and 404 carry none. `npm run check:pricing` fails if a
page marks up any other set; `check:pages` fails on more than one JSON-LD
script or a `FAQPage` that differs from the visible questions.

Validate after changes:
[validator.schema.org](https://validator.schema.org/) ·
[Rich Results Test](https://search.google.com/test/rich-results)

#### Products carry their own priced offer

- Every catalogue entry is a **priced `Offer`** whose `itemOffered` is a
  `Product` with its own priced `Offer` — no node lacks `offers` or `price`.
- `price` is a string with two decimals and a separate `priceCurrency: EUR`;
  a currency symbol inside the value is an error.
- Product `@id`s are stable and locale-independent, so the catalogue entry and
  the product page's `Product` describe **one** product.

Still absent: a product **`image`** for the 6 mm, 8 mm and peat products —
only lignin has a photo. Google's merchant listings want one; add the photos
when the owner sends them. `geo` stays on the register coordinates of the
building (59.430213, 24.956551). Add the Google Business Profile URL to
`profiles` in `site.ts` once it exists.

### Hero

Since the 2026 redesign the hero is a clean light first screen: headline, subtitle,
two actions (order calculator / "B2B and wholesale") and a graphite panel with the
three figures that decide a purchase. It has no background image
(`public/images/hero-forest.svg` is no longer referenced and can be deleted).
The "B2B" button opens the contact form with *Company with VAT* preselected.

---

## Localisation

| Locale | Routes |
| --- | --- |
| Estonian (`et`) | `/` · `/pelletid-6-mm/` · `/pelletid-8-mm/` · `/ligniin-pelletid/` · `/turbabrikett/` · `/privacy/` — default, no `/et/` prefix |
| Russian (`ru`) | `/ru/` · `/ru/pellety-6-mm/` · `/ru/pellety-8-mm/` · `/ru/ligninovye-pellety/` · `/ru/torfyanoy-briket/` · `/ru/privacy/` |
| English (`en`) | `/en/` · `/en/wood-pellets-6-mm/` · `/en/wood-pellets-8-mm/` · `/en/lignin-pellets/` · `/en/peat-briquettes/` · `/en/privacy/` |
| Polish (`pl`) | `/pl/` · `/pl/pellet-drzewny-6-mm/` · `/pl/pellet-drzewny-8-mm/` · `/pl/pellet-ligninowy/` · `/pl/brykiet-torfowy/` · `/pl/privacy/` |
| Italian (`it`) | `/it/` · `/it/pellet-di-legno-6-mm/` · `/it/pellet-di-legno-8-mm/` · `/it/pellet-di-lignina/` · `/it/bricchetti-di-torba/` · `/it/privacy/` |

**Russian (added 2026-12-11, owner's brief)** has its own commercial slugs.
Someone who swaps `et` for `ru` in an Estonian address
(`/ru/pelletid-6-mm/`, `/ru/pelletid-8-mm/`, `/ru/ligniin-pelletid/`,
`/ru/turbabrikett/`) gets a 301 to the Russian page in one hop
(`public/.htaccess`, checked by `deploy.sh`). The Russian titles, H1s,
descriptions and short answers are the brief's text; the rest was written for
the site. **The 8 mm page is new in every language** — before, 8 mm pellets
only had a card on the landing page.

Routing is configured by the `i18n` block in `astro.config.ts`
(`prefixDefaultLocale: false`), whose locale list is read from `languages` in
`src/i18n/ui.ts`.

### Translated slugs

Slugs differ per locale. `src/i18n/routes.ts` is the single declaration of
that mapping:

```ts
ligninPellets: { et: 'ligniin-pelletid', en: 'lignin-pellets', pl: 'pellet-ligninowy', it: 'pellet-di-lignina' }
```

Three things read from it — `localizePath()` and `routePath()` for links and
hreflang in the HTML, and the sitemap `serialize()` hook in `astro.config.ts`.
Because all three share one source, the sitemap and the markup cannot
disagree.

**Adding a translated slug:** edit the table, rename the file in `src/pages/`
to match, and add a 301 from the old path in `public/.htaccess`. If you rename
a page file without updating the table, the build prints
`[sitemap] /path is not in src/i18n/routes.ts` rather than shipping a page
with no hreflang.

### How the dictionary is typed

`src/i18n/ui.ts` uses Estonian as the single source of truth:

```ts
const et = { 'nav.contact': 'Kontakt', /* … */ } as const;

export type TranslationKey = keyof typeof et;
type Dictionary = Record<TranslationKey, string>;

const ru: Dictionary = { /* must implement every key */ };
const en: Dictionary = { /* must implement every key */ };
const pl: Dictionary = { /* must implement every key */ };
const it: Dictionary = { /* must implement every key */ };
```

Miss a key in `ru`, `en`, `pl` or `it` and `npm run check` fails — which also fails
CI, so an untranslated string can never reach production.

### Adding several strings at once

`node scripts/add-i18n-keys.cjs keys.json` inserts new keys into all five dictionaries
right after an anchor key. `keys.json`: `{ "anchor": "hero.ctaSecondary", "keys": { "hero.ctaB2b": { "et": "…", "ru": "…", "en": "…", "pl": "…", "it": "…" } } }`.

### Adding a string

1. Add the key to `et` in `src/i18n/ui.ts`.
2. `npm run check` — TypeScript now reports it missing from `ru`, `en`, `pl` and `it`.
3. Fill them in.
4. Use it: `const t = useTranslations(getLangFromUrl(Astro.url)); t('your.key')`

### Adding a language

The switcher, hreflang, the sitemap, the Astro routing and the JSON-LD all
follow `src/i18n/ui.ts`, and TypeScript enforces the dictionary and the slugs.
What it cannot see is the handful of lists outside the build:

1. `src/i18n/ui.ts` — the code in `languages`, `languageLabels`,
   `languageTags` and `ogLocales`, a full dictionary, and the `ui` export.
2. `src/i18n/routes.ts` — a slug for every route (the type check insists).
3. `src/pages/<code>/` — `index.astro`, `privacy.astro` and the four product
   pages, each named after its slug. Copy the Italian ones; they are
   three-line wrappers.
4. `public/contact.php` — `$allowedLangs`, or enquiries are labelled `ET`.
5. `scripts/deploy.sh` — `REQUIRED` and `SMOKE_PATHS`.
6. `scripts/check-pricing.mjs` — `PRICED_PAGES`, `ALL_PAGES`, the home-page
   pattern in `expectedProducts()`, and the new words for "Price" and
   "per tonne" in `PRICE_LABELS` / `PRICE_UNITS`.
7. `src/pages/404.astro` — the "page not found" line is written out by hand.
8. `src/config/llms.ts` (`LLMS_LANGS`) and `scripts/check-pages.mjs`
   (`LANGS`, `isHome`) — whether the language gets a section of its own in
   the llms files (et, ru, en do; pl and it are linked).
9. Check the header at 360px, 1024px and 1280px. Each language adds a pill to
   the switcher; at five, Russian fills the desktop bar to within a few pixels
   and the phone pills narrow below 400px.

### Helpers (`src/i18n/utils.ts`)

| Function | Purpose |
| --- | --- |
| `getLangFromUrl(url)` | Active locale from the URL, defaulting to `et` |
| `useTranslations(lang)` | Returns a compile-time-checked `t()` |
| `localizePath(path, lang)` | `('/privacy', 'pl')` → `/pl/privacy/` |
| `anchorLink(id, lang)` | `('contact', 'en')` → `/en/#contact` |
| `stripLocale(pathname)` | `/en/privacy/` → `/privacy` |
| `getAlternateLinks(url, site)` | `hreflang` alternates for `<head>` |

The language switcher keeps the visitor on the same page: switching to Polish
from `/en/privacy/` lands on `/pl/privacy/`, not the homepage.

---

## Project structure

```
src/
├── components/
│   ├── Header.astro          Sticky nav + mobile menu; Benefits and Packaging leave the
│   │                         bar below xl. The CTA opens #order on product pages
│   ├── LanguagePicker.astro  ET | RU | EN | PL | IT, compact pills in both bars
│   ├── LandingPage.astro     Composes the landing page sections
│   ├── Hero · Features · Specs · Calculator · Packaging · Contact · LandingFaq
│   ├── FuelTable.astro       Four fuels in one <table>, current product highlighted
│   ├── LocalDelivery.astro   Pickup in Loo · delivery in Harjumaa · wholesale from 24 t
│   ├── WoodPellets.astro     The 6 mm and 8 mm pages (`size={6 | 8}`)
│   ├── LigninPellets.astro   Lignin page
│   ├── PeatBriquettes.astro  Peat briquette page
│   ├── ProductHero.astro     Crumbs, H1, short answer, key figures, OrderCard
│   ├── OrderCard.astro       Stock badge, price, pack prices, order / WhatsApp buttons
│   ├── SpecTable.astro       Spec <table> of a product page
│   ├── FitLimits.astro       "Suitable for" / "not suitable for", with links
│   ├── OrderForm.astro       #order: product, pack, quantity, pickup or delivery, estimate
│   ├── Faq.astro             Shared FAQ (topic chips, search)
│   ├── PriceTag.astro        Every price: VAT, retail and wholesale notes
│   ├── Footer.astro · PrivacyContent.astro · MobileActionBar.astro · Logo.astro
├── config/
│   ├── site.ts               Company, contact and legal details
│   ├── pricing.ts            Prices, VAT, wholesale threshold, priceValidUntil
│   ├── packs.ts · copy.ts    Pack figures read from the copy; placeholder values
│   ├── products.ts           Names, spec rows, figures per product
│   ├── faq.ts                Which questions each page shows
│   ├── llms.ts               /llms.txt and /llms-full.txt
│   └── schema.ts             The page's JSON-LD @graph
├── i18n/{ui.ts,routes.ts,utils.ts}  Dictionary, translated slugs, helpers
├── layouts/Layout.astro      <head>, SEO, JSON-LD, scroll reveal, back-to-top
├── pages/                    index · product pages · ru/ · en/ · pl/ · it/ · privacy · 404 · llms
└── styles/global.css         Tailwind theme tokens + base styles

public/                       Copied verbatim into dist/
├── .htaccess                 Apache: HTTPS, caching, compression, CSP
├── contact.php               Form handler (the only dynamic endpoint)
├── favicon.svg               Icon source; favicon.ico and apple-touch-icon.png are made from it
├── robots.txt
└── images/
```

### Design tokens

Defined as CSS variables in `src/styles/global.css` under `@theme`, which makes
them available as ordinary Tailwind utilities (`bg-wood-600`, `text-forest-800`,
`ring-wood-200`, …).

| Scale | Role |
| --- | --- |
| `wood-50…950` | Warm amber → terracotta. **500 = #D96B27** (icons, rules, large figures), **600 = #B04F16** (every button with white text), 700 = hover |
| `forest-50…950` | Deep coniferous green — accent |
| `pine` | #1E4D3B — trust surfaces (certification card) |
| `graphite-700/800/900` | #181A17 family — footer, hero trust panel, calculator result, B2B cards |
| `stone-50 / 100 / 200` | **Overridden to warm neutrals**: #FAF9F6 page, #F5F3EE recessed band, #E5E0D8 hairline border. Other stone steps are Tailwind's |

Shadows: `shadow-soft` (cards) and `shadow-lift` (dark panels) — a hairline plus a soft lift.
Headings use -0.02em tracking; `table`, `dl` and `[data-num]` use tabular figures.

**Contrast rule (WCAG 2.2 AA, 4.5:1).** White on #D96B27 is only 3.45:1, so a
button with white text uses `wood-600` (5.28:1) and darkens to `wood-700` on hover —
never `wood-500`. On light surfaces body text is `stone-600` or darker and small
labels `stone-500` at the lightest (4.56:1 on the page colour); `stone-400` is for
dark surfaces only. Placeholders are `stone-500`.

### Scroll animations

Add `data-animate` to any element to fade-and-rise it into view; add
`data-animate-stagger` to a set of siblings to offset them. An
`IntersectionObserver` in `Layout.astro` reveals them once.

Two deliberate guards: the hiding CSS is scoped to `html.js` (set by an inline
script in `<head>`), so **content is never hidden from crawlers or no-JS
visitors**, and `prefers-reduced-motion` disables the effect entirely.

---

## Redesign 2026 — what the home page is made of

Built on branch `redesign-2026`. Order of sections: hero → "Why KR Wood" bento →
products → order calculator → packaging → FAQ → contact. **The home page must always
show all four products (peat briquettes, 6 mm and 8 mm wood pellets, lignin pellets),
each with price and description** — `npm run check:pricing` counts four prices.

| Part | File | Notes |
| --- | --- | --- |
| Bento "Why KR Wood" | `Features.astro` | The comparison bars use real catalogue figures, read from the dictionary by `src/config/figures.ts` |
| Product cards + use-case tabs | `Specs.astro` | Tabs *All / For home / Boiler houses (B2B) / Industrial lignin* only hide cards in the browser; "All" is the default and the HTML always holds all four |
| Order calculator | `Calculator.astro` | Fuel, packaging, quantity → weight, packs, heat energy (≥ / ≈ kWh), share of a 24 t truck, wholesale note; the button pre-fills the contact form |
| Packaging | `Packaging.astro` | Schematics carry numbered markers that match the numbered list; "Calculate" opens the calculator on that format |
| FAQ | `Faq.astro` | Topic chips; search from six questions up; answers open over 220 ms (`::details-content`). All text stays in the DOM and in the FAQPage JSON-LD |
| Mobile bar | `MobileActionBar.astro` | Phones only: call / get a quote, 48 px targets; slides away while the contact form is on screen |
| Form helpers | `src/scripts/prefill.ts` | `prefillMessage()` never overwrites text the visitor typed |

**No figure is typed twice.** The calculator and the order form read weights and
pack counts from the packaging copy ("65 kotti × 15 kg", "96 pakki, kokku 1000 kg",
via `src/config/packs.ts`) and heat values from the product cards; the build stops
if a figure can no longer be read or 65 × 15 ≠ 975. The wholesale threshold comes
from `pricing.ts`. The landing-page calculator shows weight and energy, not money;
the price estimate is in the order form on each product page.

The landing pages also show the four-fuel table (`FuelTable.astro`) after the
product cards and the warehouse-and-delivery block (`LocalDelivery.astro`)
before the FAQ, in every language.

### Product pages (2026-12)

All four share one order of blocks: `ProductHero` (crumbs, H1, short answer,
key figures, `OrderCard` with stock, price and pack prices) → spec table →
suitable / not suitable → about and benefits → (pellets: 6 mm vs 8 mm) →
four-fuel table → warehouse and delivery → FAQ → order form. Lignin keeps its
photo, trade and applications sections; peat keeps the gas equivalent and the
ash section.


---

## Contact form

The site is static apart from `public/contact.php`, which runs on the host's
PHP 8.3 and posts to `MAIL_TO` via `mail()`. It returns JSON (`{"ok":true}`)
and the client submits it with `fetch`, so the page never reloads.

Protections in place:

- **Honeypot** field (`website`) — bots that fill it get a fake `200 OK`
- **Per-IP throttle**, 30 s between submissions
- **Header-injection filter** on all single-line fields
- Server-side validation of name, email, message and the consent checkbox
- `Reply-To` is the visitor; `From` stays on your own domain so SPF/DMARC pass

The form has a *Who are you?* choice (private customer / company with VAT).
`contact.php` reads only name, email, phone and message, so the browser writes the
choice into the first line of the message (`[Company with VAT]`). Quick call /
WhatsApp / email buttons sit above the form and a warehouse card (Saha tee 18d, Loo)
beside it.

### Order form (product pages)

`OrderForm.astro` (`#order`) posts to the same `contact.php` with
`form=order`: product, pack, quantity (1–9999), pickup or delivery, the
delivery address (required only for delivery), the estimate the visitor saw,
name, and **phone or e-mail** — one of the two is enough. The estimate is goods
only, from `pricing.ts`; from 24 t it says "wholesale price on request"
instead. The e-mail subject is *New order*, and `Reply-To` is set only when an
e-mail was given. The honeypot, throttle and header filter are the same.
**Never send a test order to the live site** — it reaches the owner's inbox.

Change the recipient by editing `MAIL_TO` at the top of the file. If mail is not
arriving, check `~/public_html/error_log` on the server.

---

## Visit counter

The footer shows total visits and visits today, served by
**`public/counter.php`** — the second dynamic endpoint alongside the contact
form. `src/components/VisitCounter.astro` renders it.

### Why not a third-party counter service

`public/.htaccess` sets `default-src 'self'` and does not override
`connect-src`, so a `fetch` to CountAPI, Firebase, a Cloudflare Worker on
another domain or any other origin is **blocked by the CSP — silently, with no
visible error**, exactly as described under Analytics above. A same-origin
endpoint needs no CSP change, no third-party account that can lapse, and keeps
the data on your own server.

### ⚠️ The data file must stay outside the document root

Counts live in **`/home/r319522/var/krwood/visits.json`**, one level above
`public_html`. That is not a style choice: `scripts/deploy.sh` syncs `dist/`
over the document root with `rsync --delete`, excluding only `.well-known/`.
A counter file inside `public_html` would be **deleted on every deploy**,
resetting the counts each time the site is published.

The path is derived from `DOCUMENT_ROOT`, so no username is hardcoded.
Override it with `KRWOOD_COUNTER_DIR` if the layout changes.

| | |
| --- | --- |
| `GET /counter.php` | Read the counts, change nothing |
| `POST /counter.php` | Count this visit if it is new, then read the counts |

Only `POST` increments, so a crawler or a prefetch issuing `GET` cannot
inflate the figures. Known bot user agents are never counted, and
`robots.txt` disallows the endpoint.

### What counts as a visit

One visit per browser session, not per page view. The client `POST`s once and
then records a `sessionStorage` flag — not a cookie, so nothing persists after
the tab closes. `counter.php` applies its own 30-minute per-visitor window as
well, so clearing storage mid-visit does not double-count.

Concurrent writes are serialised with `flock`. Verified: 40 simultaneous
visits produce a total of exactly 40, with no lost updates. A new day resets
the daily figure and never the total; "today" rolls over at midnight
`Europe/Tallinn`.

### Privacy

`visits.json` holds **two integers and a date** — no IP address, user agent,
page, referrer or identifier of any kind, and no cookie is set. Repeat visits
are recognised through a temporary marker file whose *filename* is a salted
SHA-256 hash; the salt rotates daily, markers expire after 30 minutes, and the
address itself is never written anywhere. Nothing stored is personal data, so
the counter needs no consent banner and no privacy-policy change.

### Resetting or seeding the counts

```bash
ssh krwood-server 'cat /home/r319522/var/krwood/visits.json'
ssh krwood-server 'echo "{\"total\":0,\"today\":0,\"date\":\"\"}" > /home/r319522/var/krwood/visits.json'
```

If the counter stops appearing, the element stays hidden by design rather than
showing a visitor an error. Check `~/public_html/error_log` for
`krwood.ee counter:` lines.

---

## Deployment

Deploys run **directly over SSH** from your machine. One command builds and
ships:

```bash
npm run deploy
```

| Command | Does |
| --- | --- |
| `npm run deploy` | Type-check, build, upload, swap, smoke-test |
| `npm run deploy:dry` | Show exactly what would change — writes nothing |
| `npm run deploy:rollback` | Restore the previous deploy |
| `npm run deploy:backups` | List restore points on the server |

Flags pass through the script directly:
`bash scripts/deploy.sh --no-build` deploys the existing `dist/` without
rebuilding; `--skip-smoke` skips the post-deploy HTTP checks.

### How it works

This machine has no `rsync` (Git Bash ships `ssh`, `scp` and `tar` only), but
the server has rsync 3.1.3. So the script tars `dist/`, uploads it to a
staging directory outside the web root, and has the **server** rsync staging →
`public_html`.

That matters: the naive approach — delete the document root, then extract —
leaves the site returning 404s for the duration. Syncing from staging swaps
the site in a single pass with no visible gap.

```
npm run check + build
   └─ verify dist/ has index.html, ru/ en/ pl/ it/, .htaccess, contact.php, llms files
        └─ check:sitemap, check:pricing, check:pages on dist/
             └─ tar → scp → ~/.deploy/staging/
                  └─ guard: refuse to sync if staging has no index.html
                       └─ back up current site → ~/.deploy/backups/<timestamp>.tar.gz
                            └─ rsync -rlt --delete --chmod=D755,F644 staging/ → public_html/
                                 └─ prune to the last 5 backups, clean staging
                                      └─ curl every home and product page, privacy, llms files,
                                         the redirect hop budgets and a 404 — any miss fails the run
```

### What is never deleted

`--delete` makes the document root match `dist/` exactly, **except**
`.well-known/`, which is excluded. That directory holds the ACME/AutoSSL
challenge files — removing it breaks HTTPS certificate renewal.

Anything else you place in `public_html` by hand **will be deleted** on the
next deploy. Put it in `public/` in this repo instead, unless it must not be in
the repository at all. In that case list its top-level name, one per line, in
`~/.deploy/protected.list` **on the server**. Both `deploy.sh` and the Actions
workflow read that list and leave those paths alone: no `--delete`, no copy in
the backup, nothing removed on rollback. The list is kept only on the server,
so the names in it never appear in this public repository. A dry run prints
how many entries it found (`server-protected paths`).

### Rollback

Every deploy backs up the live site first, keeping the last five:

```bash
npm run deploy:backups    # 284K 20260914-101302.tar.gz
npm run deploy:rollback   # restores the most recent
```

Change the retention count with `KRWOOD_KEEP_BACKUPS=10 npm run deploy`.

### Configuration

Defaults are at the top of `scripts/deploy.sh`, each overridable by an
environment variable:

| Variable | Default |
| --- | --- |
| `KRWOOD_SSH_HOST` | `krwood-server` (alias in `~/.ssh/config`) |
| `KRWOOD_DOCROOT` | `/home/r319522/public_html` |
| `KRWOOD_REMOTE_BASE` | `/home/r319522/.deploy` |
| `KRWOOD_KEEP_BACKUPS` | `5` |

### GitHub Actions

`.github/workflows/deploy.yml` is now **manual-only** (`workflow_dispatch`).
It no longer runs on push, so it cannot mark a commit as failed. It remains as
a fallback for deploying away from your usual machine, and still needs the
secrets listed below. To restore automatic deploys, re-add the `push` trigger
documented in the file header.

### Required GitHub secrets

`Settings → Secrets and variables → Actions`

| Secret | Value | Required |
| --- | --- | --- |
| `SSH_PRIVATE_KEY` | Full private key, including the BEGIN/END lines | Yes |
| `SSH_HOST` | `krwood.ee` | Yes |
| `SSH_USER` | `r319522` | Yes |
| `DEPLOY_PATH` | `/home/r319522/public_html/` | Yes |
| `SSH_PORT` | `22` | No — defaults to `22` |
| `SSH_KNOWN_HOSTS` | Output of `ssh-keyscan krwood.ee` | Recommended |

Without `SSH_KNOWN_HOSTS` the workflow falls back to `ssh-keyscan` at runtime
(trust-on-first-use) and logs a warning. Pinning the key closes that gap:

```bash
ssh-keyscan krwood.ee
```

### Generating a deploy key

Use a dedicated key rather than your personal one:

```bash
ssh-keygen -t ed25519 -C "github-actions-krwood" -f ~/.ssh/krwood_deploy -N ""
ssh-copy-id -i ~/.ssh/krwood_deploy.pub r319522@krwood.ee
```

A dedicated deploy key already exists at `~/.ssh/krwood_deploy` and its public
half is installed in the server's `authorized_keys`. Paste the private half
into `SSH_PRIVATE_KEY` if you want the fallback workflow working:

```powershell
Get-Content ~/.ssh/krwood_deploy -Raw | Set-Clipboard
```

To run it: `Actions → Deploy to Radicenter (manual fallback) → Run workflow`.
It has a **dry run** toggle that lists what would change without writing.
Like the local script, its rsync excludes `.well-known/` — plus `.git/`,
`cgi-bin/`, `error_log` and `.user.ini`.
