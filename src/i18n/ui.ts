/**
 * Centralised translation dictionary for krwood.ee
 *
 * Estonian (`et`) is the single source of truth: its keys define the
 * `TranslationKey` union, and the other dictionaries are typed as `Dictionary`.
 * If a translation is missing or misspelled in any language, `npm run check`
 * fails at build time instead of silently rendering a raw key.
 */

export const languages = {
  et: 'Eesti',
  ru: 'Русский',
  en: 'English',
  pl: 'Polski',
  it: 'Italiano',
} as const;

/** Short labels used by the language switcher (ET | RU | EN | PL | IT). */
export const languageLabels = {
  et: 'ET',
  ru: 'RU',
  en: 'EN',
  pl: 'PL',
  it: 'IT',
} as const;

/**
 * BCP 47 tags for <html lang> and hreflang alternates.
 *
 * Language-only, deliberately. Region subtags such as `et-EE` or `pl-PL`
 * narrow targeting to users in that country, which would exclude Estonian
 * and Polish speakers elsewhere in the EU — not what an exporter wants.
 * These values must match the ones emitted in the sitemap; see the
 * `serialize` hook in astro.config.ts.
 */
export const languageTags = {
  et: 'et',
  ru: 'ru',
  en: 'en',
  pl: 'pl',
  it: 'it',
} as const;

/**
 * og:locale uses the language_TERRITORY convention rather than BCP 47,
 * so it is kept separate from `languageTags`.
 */
export const ogLocales = {
  et: 'et_EE',
  ru: 'ru_RU',
  en: 'en_GB',
  pl: 'pl_PL',
  it: 'it_IT',
} as const;

export const defaultLang = 'et' as const;

/**
 * The locale `hreflang="x-default"` points at — the version for a visitor
 * whose language the site does not have. Estonian, the default locale, since
 * 11.12.2026 (owner's brief); it was English before that. Read by
 * Layout.astro and the sitemap in astro.config.ts.
 */
export const xDefaultLang = 'et' as const;

export type Lang = keyof typeof languages;

/* -------------------------------------------------------------------------- */
/* Estonian — default locale, served at the site root                         */
/* -------------------------------------------------------------------------- */

const et = {
  // --- SEO / document meta -------------------------------------------------
  'meta.title': 'Pelletid (puidugraanulid) ENplus A1 | KR Wood Eesti',
  'meta.description':
    'ENplus A1 pelletid ehk puidugraanulid 6 ja 8 mm, ligniini pelletid ja turbabrikett alates 1 alusest. Ladu Loos, Tallinna piiril; tarne Harjumaal ja üle Eesti.',
  'meta.ogAlt': 'KR Wood premium pelletid',

  // --- Accessibility -------------------------------------------------------
  'a11y.skipToContent': 'Liigu põhisisu juurde',
  'a11y.openMenu': 'Ava menüü',
  'a11y.closeMenu': 'Sulge menüü',
  'a11y.chooseLanguage': 'Vali keel',
  'a11y.backToTop': 'Tagasi üles',
  'a11y.homepage': 'KR Wood — avaleht',

  // --- Shared labels and units ---------------------------------------------
  'breadcrumb.home': 'Avaleht',
  'answer.title': 'Lühidalt tootest',
  'unit.mm': 'mm',
  'unit.kg': 'kg',
  'unit.t': 't',
  'unit.kwh': 'kWh',
  'unit.mgkg': 'mg/kg',

  // --- Navigation ----------------------------------------------------------
  'nav.features': 'Eelised',
  'nav.specs': 'Tooted',
  'nav.packaging': 'Pakendid',
  'nav.contact': 'Kontakt',
  'nav.cta': 'Küsi pakkumist',

  // --- Hero ----------------------------------------------------------------
  'hero.badge': 'ENplus® A1 sertifitseeritud',
  'hero.title': 'Premium pelletid',
  'hero.titleAccent': 'Teie kodu soojaks',
  'hero.subtitle':
    '100% looduslik okaspuit ilma liimide ja keemiliste lisaaineteta. Müüme jaemüügis alates 1 alusest ja hulgi täisautokoormaga alates {min} tonnist: ladu on Loos, Tallinna piiril, ja toome kauba kohale Tallinnas, Harjumaal ja üle Eesti.',
  'hero.ctaPrimary': 'Telli kohe',
  'hero.ctaSecondary': 'Vaata tooteid',
  'hero.ctaB2b': 'Hulgimüük ettevõtetele',
  'hero.trustCertified': 'sertifitseeritud',
  'hero.stat1Value': '4,9+',
  'hero.stat1Unit': 'kWh/kg',
  'hero.stat1Label': 'Kütteväärtus',
  'hero.stat2Value': '< 0,5',
  'hero.stat2Unit': '%',
  'hero.stat2Label': 'Tuhasisaldus',
  'hero.stat3Value': '< 8',
  'hero.stat3Unit': '%',
  'hero.stat3Label': 'Niiskusesisaldus',

  // --- Features ------------------------------------------------------------
  'features.eyebrow': 'Miks KR Wood',
  'features.title': 'Puhas soojus, millele saate kindel olla',
  'features.subtitle':
    'Meie pelletid pressitakse värskest okaspuidu saepurust ilma sideaineteta. Iga partii läbib kvaliteedikontrolli, et Teie katel töötaks tõrgeteta kogu kütteperioodi.',
  'features.heat.title': 'Kõrge kütteväärtus',
  'features.heat.text':
    'Üle 4,9 kWh/kg tähendab rohkem soojust iga koti kohta ja märgatavalt väiksemat kütusekulu kogu hooaja jooksul.',
  'features.ash.title': 'Madal tuhasisaldus',
  'features.ash.text':
    'Alla 0,5% tuhka hoiab katla ja korstna puhtana ning vähendab hoolduse ja tuha eemaldamise vajaduse miinimumini.',
  'features.eco.title': '100% ökoloogiline',
  'features.eco.text':
    'Ainult puhas puit — ei mingeid liime, värve ega keemilisi lisaaineid. CO₂-neutraalne ja täielikult taastuv kütus.',
  'features.quality.title': 'ENplus® A1 kvaliteet',
  'features.quality.text':
    'Iga partii vastab rangele Euroopa standardile: ühtlane läbimõõt, kõrge tihedus ja minimaalne peenosakeste sisaldus.',

  // --- Specifications ------------------------------------------------------
  'specs.eyebrow': 'Tooted',
  'specs.title': 'Pelletid ja tehnilised näitajad',
  'specs.subtitle':
    'ENplus A1 puidugraanulid kahes läbimõõdus, 6 mm ja 8 mm, ning tööstuslikuks kasutuseks mõeldud 8 mm ligniini pelletid. Valige toode vastavalt oma katlale ja kasutusotstarbele.',
  'specs.d6.title': 'Pelletid 6 mm',
  'specs.d6.desc': 'Universaalne valik kodukateldele, pelletikaminatele ja väiksematele süsteemidele.',
  'specs.d6.badge': 'Populaarseim',
  'nav.pellet6': 'Pelletid 6 mm',
  'nav.pellet8': 'Pelletid 8 mm',
  'category.woodPellets': 'Puidupelletid',
  'specs.more': 'Vaata lähemalt',
  'pellet6.meta.title': 'Pelletid 6 mm ENplus A1 — tarne üle Eesti | KR Wood',
  'pellet6.meta.description':
    'ENplus A1 pelletid 6 mm kodukateldele ja pelletikaminatele, {price} tonn alates 1 alusest. Kütteväärtus {calorific}. Tarne Tallinnas ja Harjumaal või Loo laost.',
  'pellet6.hero.title': 'Pelletid 6 mm',
  'pellet6.hero.titleAccent': 'Kodukateldele ja pelletikaminatele',
  'pellet6.answer.text':
    'KR-Wood OÜ müüb sertifitseeritud ENplus® A1 puidupelleteid 6 mm hinnaga {price} tonn (sisaldab {vat}% käibemaksu): {bagKg} kg kottides alusel ({bags}, {palletKg} kg) või Big Bagis ({bigBagKg} kg). Kütteväärtus on {calorific} ja tuhasisaldus {ash}. Kauba saab ise peale võtta Loo laost ({street}, Tallinna piiril) või tellida kohale Tallinnas, Harjumaal ja üle Eesti.',
  'pellet6.overview.eyebrow': 'Toode',
  'pellet6.overview.title': '6 mm pelletid ENplus A1 kvaliteediga',
  'pellet6.overview.p1':
    'Meie 6 mm pelletid pressitakse värskest okaspuidu saepurust (mänd, kuusk) ilma liimide, sideainete ja keemiliste lisaaineteta. Need vastavad ENplus A1 klassile — Euroopa puidugraanulite kvaliteedisertifikaadi kõrgeimale tasemele.',
  'pellet6.overview.p2':
    'Läbimõõt 6 mm on universaalne valik kodukateldele, pelletikaminatele ja väiksematele süsteemidele. Kahtluse korral kontrollige, millist läbimõõtu Teie katla tootja soovitab.',
  'pellet6.benefits.title': 'Miks valida 6 mm pelletid',
  'pellet6.specs.title': '6 mm pelletite tehnilised näitajad',
  'pellet6.specs.subtitle': 'ENplus A1 klassi näitajad, pakendid ja hind tonni kohta.',
  'pellet6.fit.title': 'Kus 6 mm pelleteid kasutada',
  'pellet6.fit.i1': 'Kodustele pelletikateldele',
  'pellet6.fit.i2': 'Pelletikaminatele',
  'pellet6.fit.i3': 'Automaatsetele pelletipõletitele',
  'pellet6.fit.i4': 'Eramajade küttesüsteemidele',
  'pellet6.limit.i1': 'Kateldele, mille tootja näeb ette 8 mm pelleti',
  'pellet6.compare.title': '6 mm või 8 mm pelletid?',
  'pellet6.compare.lead':
    'Mõlemad on sama ENplus A1 kvaliteediga — kütteväärtus, tuhasisaldus ja niiskusesisaldus on samad. Erinevus on läbimõõdus ja kasutuses.',
  'pellet6.compare.use': 'Sobib',
  'pellet6.compare.price': 'Hind tonni kohta',
  'pellet6.compare.grade': 'Kvaliteediklass',
  'pellet6.compare.link': 'Vaata 8 mm pelleteid',
  'pellet6.faq.eyebrow': 'KKK',
  'pellet6.faq.title': '6 mm pelletid: korduma kippuvad küsimused',
  'pellet6.faq.q1': 'Millistele katlatele ja kaminatele 6 mm pelletid sobivad?',
  'pellet6.faq.a1':
    'Läbimõõt 6 mm on universaalne valik kodukateldele, pelletikaminatele ja väiksematele süsteemidele. Sobiva läbimõõdu määrab Teie seadme tootja, seega vaadake enne ostu kasutusjuhendist, millist pelletit ta soovitab.',
  'pellet6.faq.q2': 'Kui palju 6 mm pelletid maksavad?',
  'pellet6.faq.a2':
    '6 mm ENplus A1 pelletid maksavad {price} {perTon}; see on jaehind alates 1 alusest või Big Bagist. {vatNote} Alus {bagKg} kg kottidega ({palletKg} kg) maksab {palletPrice}, Big Bag ({bigBagKg} kg) {bigBagPrice}. Alates {min} tonnist (täisautokoorem) teeme eraldi hulgipakkumise.',
  'pellet6.faq.q3': 'Mis vahe on 6 mm ja 8 mm pelletitel?',
  'pellet6.faq.a3':
    'Kvaliteet on sama: ENplus A1, kütteväärtus {calorific}, tuhasisaldus {ash} ja niiskusesisaldus {moisture}. Erinevus on läbimõõdus: 6 mm sobib kodukateldele, pelletikaminatele ja väiksematele süsteemidele, 8 mm suurematele katlamajadele, tööstuslikele põletitele ja mahukale tarbimisele.',
  'pellet6.faq.q4': 'Millises pakendis 6 mm pelleteid saab?',
  'pellet6.faq.a4':
    '15 kg kotid alustel (65 kotti, kokku 975 kg alusel, termokile all ja ilmastikukindlalt) või 1000 kg Big Bag tõstesangade ja põhjaluugiga. Kotid sobivad eramajadele, Big Bag on parim valik suurema koguse soodsaks ladustamiseks.',
  'pellet6.faq.q5': 'Kuhu te 6 mm pelleteid tarnite?',
  'pellet6.faq.a5':
    'Toome pelletid koos mahalaadimisega kohale Tallinnas (sh Lasnamäel), Maardus, Viimsis, Rae ja Jõelähtme vallas, kogu Harjumaal ja üle Eesti, alates 1 alusest. Kauba saab ka ise peale võtta Loo laost ({street}), 3 minuti sõidu kaugusel Tallinna piirist. Täisautokoormad (24 t) ja konteinerid saadame Baltikumi ja mis tahes muusse riiki.',
  'pellet6.faq.q6': 'Kas pelletid sisaldavad lisaaineid?',
  'pellet6.faq.a6':
    'Ei. Pelletid pressitakse värskest okaspuidu saepurust (mänd, kuusk) ilma liimide, sideainete ja keemiliste lisaaineteta — see on 100% looduslik ja taastuv kütus.',

  // --- 8 mm pellets page (shares the 6 mm page’s component) -----------------
  'pellet8.meta.title': 'Pelletid 8 mm ENplus A1 kateldele ja katlamajadele | KR Wood',
  'pellet8.meta.description':
    'ENplus A1 pelletid 8 mm võimsatele kateldele ja katlamajadele: {price} tonn koos käibemaksuga. Kotid {bagKg} kg või Big Bag. Ladu Loos, tarne Tallinnas ja üle Eesti.',
  'pellet8.hero.title': 'Pelletid 8 mm',
  'pellet8.hero.titleAccent': 'Võimsatele kateldele ja katlamajadele',
  'pellet8.answer.text':
    'KR-Wood OÜ tarnib 8 mm ENplus® A1 puidupelleteid Tallinnas ja üle Eesti hinnaga {price} tonn (sisaldab {vat}% käibemaksu): {bagKg} kg kottides alusel ({palletKg} kg) või Big Bagis ({bigBagKg} kg). 100% okaspuidust graanulite kütteväärtus on {calorific} ja tuhasisaldus {ash}. Väljastame alates 1 alusest Loo laost ({street}) ja toome kauba koos mahalaadimisega kohale.',
  'pellet8.overview.title': '8 mm pelletid ENplus A1 kvaliteediga',
  'pellet8.overview.p1':
    'See on sama puit suuremas mõõdus: värske okaspuidu (mänd, kuusk) saepuru, pressitud ilma liimide, sideainete ja keemiliste lisaaineteta. Klass on ENplus A1, Euroopa puidugraanulite kvaliteedisertifikaadi kõrgeim tase.',
  'pellet8.overview.p2':
    'Jämedamat graanulit vajavad seadmed, mille tigu ja põleti on selle järgi ehitatud: võimsad katlad, moodulkatlamajad ja tööstuslikud põletid. Enne ostu vaadake põleti passi, lubatud läbimõõt on seal kirjas.',
  'pellet8.benefits.title': 'Miks katlamajad valivad 8 mm',
  'pellet8.benefits.b1.title': 'Sama palju soojust kui 6 mm',
  'pellet8.benefits.b1.text':
    'Kütteväärtus {calorific}. Läbimõõt seda ei muuda, nii et kütusekulu ei pea ümber arvutama.',
  'pellet8.benefits.b2.title': 'Vähem puhastuspause',
  'pellet8.benefits.b2.text':
    'Tuhasisaldus {ash}: põleti ja soojusvaheti püsivad kauem puhtad ning ära vedada on vähe.',
  'pellet8.benefits.b3.title': 'Lihtne laadida suurtes kogustes',
  'pellet8.benefits.b3.text':
    'Big Bag {bigBagKg} kg liigub tõstesangadest tõstukiga ja tühjeneb põhjaluugi kaudu otse punkrisse.',
  'pellet8.benefits.b4.title': 'Ühtlane etteanne',
  'pellet8.benefits.b4.text':
    'ENplus A1 tähendab ühtlast läbimõõtu, suurt tihedust ja vähe puru, nii et tigu annab kütust ühtlaselt ette.',
  'pellet8.specs.title': '8 mm pelletite tehnilised näitajad',
  'pellet8.fit.title': 'Kus 8 mm pelleteid kasutada',
  'pellet8.fit.i1': 'Võimsatele kodu- ja ärihoonete pelletikateldele',
  'pellet8.fit.i2': 'Moodulkatlamajadele',
  'pellet8.fit.i3': 'Tööstuslikele katlamajadele, mille põletid on mõeldud 8 mm pelletile',
  'pellet8.limit.i1': 'Pelletikaminatele ja põletitele, mis on mõeldud 6 mm pelletile',
  'pellet8.compare.title': '8 mm või 6 mm pelletid?',
  'pellet8.compare.lead':
    'Kütteväärtus, tuhk ja niiskus on samad. Valiku teeb seade: teo mõõt ja põleti passis lubatud läbimõõt.',
  'pellet8.compare.link': 'Vaata 6 mm pelleteid',
  'pellet8.faq.title': '8 mm pelletid: korduma kippuvad küsimused',
  'pellet8.faq.q1': 'Mille poolest erinevad 8 mm pelletid 6 mm pelletitest?',
  'pellet8.faq.a1':
    'Ainult läbimõõdu poolest. Mõlemad on ENplus A1 klassist: kütteväärtus {calorific}, tuhasisaldus {ash} ja niiskusesisaldus {moisture}. 8 mm on mõeldud võimsatele kateldele ja katlamajadele, 6 mm kodukateldele ja pelletikaminatele.',
  'pellet8.faq.q2': 'Kui palju 8 mm pelletid maksavad ja millises pakendis neid saab?',
  'pellet8.faq.a2':
    '8 mm pelletid maksavad {price} {perTon}; see on jaehind alates 1 alusest või Big Bagist. {vatNote} Alus {bagKg} kg kottidega ({bags}, {palletKg} kg) maksab {palletPrice}, Big Bag ({bigBagKg} kg) {bigBagPrice}.',
  'pellet8.faq.q3': 'Kuidas 8 mm pelletid kätte saab?',
  'pellet8.faq.a3':
    'Kauba saab ise peale võtta Loo laost ({street}), 3 minuti sõidu kaugusel Tallinna piirist ja Lasnamäelt, {hours}. Toome pelletid ka kohale Tallinnas, Harjumaal ja üle Eesti ning laadime maha.',
  'pellet8.faq.q4': 'Kas 8 mm pelleteid saab osta hulgi?',
  'pellet8.faq.a4':
    'Jah, täisautokoormana alates {min} tonnist: Eestisse, Baltikumi ja mujale EL-i, iga partiiga on kaasas kvaliteedipass. Hulgihinna ütleme päringu peale.',
  'pellet8.faq.q5': 'Kuidas teada saada, kas minu katel vajab 8 mm pelleteid?',
  'pellet8.faq.a5':
    'Vaadake katla või põleti passi: tootja märgib seal lubatud läbimõõdu. Kui kirjas on 6 mm, siis 8 mm ei sobi — tigu võib kinni kiiluda. Kui passi pole, küsige läbimõõtu katla tootjalt või müüjalt.',
  'specs.d8.title': 'Pelletid 8 mm',
  'specs.d8.desc': 'Sobib suurematele katlamajadele, tööstuslikele põletitele ja mahukale tarbimisele.',
  'specs.d8.badge': 'Tööstuslik',
  'specs.lignin.title': 'Ligniini pelletid 8 mm',
  'specs.lignin.desc':
    'Ligniin on looduslik polümeer, mis annab puidule tugevuse — ja üks energiarikkamaid biomassi fraktsioone. 8 mm pelletiks pressitult ja 1000 kg suurkottides tarnituna põleb see kuumemalt kui tavalised puidugraanulid ning leiab kasutust paljudes tööstusharudes.',
  'specs.lignin.badge': 'Energiarikas kütus ja tööstuslik tooraine',
  'specs.table.param': 'Parameeter',
  'specs.table.value': 'Väärtus',
  'specs.tabs.label': 'Valige kasutusotstarve',
  'specs.tabs.all': 'Kõik tooted',
  'specs.tabs.home': 'Koduks',
  'specs.tabs.boiler': 'Katlamajad',
  'specs.tabs.industrial': 'Tööstuslik ligniin',
  'specs.row.diameter': 'Läbimõõt',
  'specs.row.length': 'Pikkus',
  'specs.row.calorific': 'Kütteväärtus',
  'specs.row.ash': 'Tuhasisaldus',
  'specs.row.moisture': 'Niiskusesisaldus',
  'specs.row.density': 'Puistetihedus',
  'specs.row.fines': 'Peenosakesed',
  'specs.row.material': 'Tooraine',
  'specs.value.material': 'Okaspuit (mänd, kuusk)',
  'specs.value.length': '10–40 mm',
  'specs.value.calorific': '≥ 4,9 kWh/kg',
  'specs.value.ash': '≤ 0,5 %',
  'specs.value.moisture': '≤ 8 %',
  'specs.value.density': '≥ 650 kg/m³',
  'specs.value.fines': '≤ 1 %',
  'specs.row.retailPrice': 'Jaehind',
  'specs.row.wholesalePrice': 'Hulgihind',
  'specs.value.retail': '{price} {perTon}, sisaldab {vat}% käibemaksu',
  'specs.value.wholesale': 'Päringu alusel, alates {min} tonnist (täisautokoorem)',

  // --- Pricing -------------------------------------------------------------
  // Amounts live in src/config/pricing.ts, not here. The published price is the
  // retail price from 1 pallet or Big Bag; from {min} tonnes (a full truck) the
  // wholesale price is quoted on request (owner, 11.12.2026).
  'price.label': 'Hind',
  'price.perTon': 'tonni kohta',
  'price.vatIncluded': 'Sisaldab {vat}% käibemaksu',
  // Shown only in the export locales (NET_PRICE_LOCALES); required here by type.
  'price.netLabel': 'ilma käibemaksuta',
  'price.wholesaleNote': 'Hulgihind alates {min} tonnist: küsige pakkumist',
  'price.retail.palletOrBigbag': 'Jaehind alates 1 alusest või Big Bagist',
  'price.retail.bigbag': 'Jaehind alates 1 Big Bagist',
  'price.retail.pallet': 'Jaehind alates 1 alusest',

  // --- Packaging -----------------------------------------------------------
  'packaging.eyebrow': 'Pakendid',
  'packaging.title': 'Pakendid ja tarne',
  'packaging.subtitle':
    'Valige pakend vastavalt oma ladustamisvõimalustele. Kõik alused on kile all ja ilmastikukindlad.',
  'packaging.bags.title': '15 kg kotid alusel',
  'packaging.bags.desc':
    '65 kotti alusel, kokku 975 kg. Mugav käsitseda ja ladustada — sobib ideaalselt eramajadele.',
  'packaging.bags.spec1': '65 kotti × 15 kg',
  'packaging.bags.spec2': '975 kg alusel',
  'packaging.bags.spec3': 'Termokile kaitse',
  'packaging.bigbag.title': 'Big Bag 1000 kg',
  'packaging.bigbag.desc':
    'Suurkott tõstesangade ja põhjaluugiga. Parim valik suurema koguse soodsaks ladustamiseks.',
  'packaging.bigbag.spec1': '1000 kg suurkott',
  'packaging.bigbag.spec2': 'Tõstesangad',
  'packaging.bigbag.spec3': 'Põhjaluuk tühjendamiseks',
  'packaging.delivery.title': 'Tarne ja eksport',
  'packaging.delivery.desc':
    'Toome kauba koos mahalaadimisega kohale Tallinnas (sh Lasnamäel), Harjumaal ja üle Eesti, alates 1 alusest. Ise saab kauba peale võtta meie laost Loos, 3 minuti sõidu kaugusel Tallinna piirist. Täisautokoormad ja konteinerid saadame Baltikumi ja mis tahes muusse riiki.',
  'packaging.delivery.spec1': 'Tallinn, Harjumaa ja kogu Eesti',
  'packaging.delivery.spec2': 'Baltikum ja EL',
  'packaging.delivery.spec3': 'Täisautokoormused 24 t',
  'packaging.cta': 'Küsi hinnapakkumist',

  // --- Where a product fits, fuel comparison, pickup and delivery -----------
  'fit.yes': 'Sobib',
  'fit.no': 'Ei sobi',
  'fit.limit.woodStoves':
    'Puuküttega ahjudele ja kaminatele, millel pole pelletipõletit: neile sobib turbabrikett',
  'compare.eyebrow': 'Võrdlus',
  'compare.title': 'Võrrelge nelja kütust',
  'compare.lead':
    'Pelletid, ligniin ja turbabrikett ühes tabelis: hind, pakend, kütteväärtus ja sobiv seade. Hinnad on jaehinnad alates 1 alusest või Big Bagist.',
  'compare.col.fuel': 'Kütus',
  'compare.col.price': 'Hind (koos KM-iga {vat}%)',
  'compare.col.use': 'Millisele seadmele sobib',
  'compare.peatAsh': 'Kõrgem kui pelletitel',
  'compare.use.pellet6': 'Kodused pelletikatlad, pelletikaminad, automaatsed põletid',
  'compare.use.pellet8': 'Võimsad pelletikatlad, moodul- ja tööstuskatlamajad',
  'compare.use.lignin': 'Tööstuslikud tahkekütuse- ja pelletikatlad, koostootmisjaamad',
  'compare.use.peat': 'Puuküttega ahjud ja pliidid, suletud kaminasüdamikud, tahkekütusekatlad',
  'local.eyebrow': 'Ladu ja tarne',
  'local.title': 'Pealevõtt Tallinna piiril (Loo) ja tarne üle Harjumaa',
  'local.pickup.title': 'Tulge ise järele',
  'local.pickup.text':
    '{street}, Loo — 3 minuti sõidu kaugusel Tallinna piirist ja Lasnamäelt. Väljastame alates 1 alusest või Big Bagist, {hours}.',
  'local.delivery.title': 'Tarne koos mahalaadimisega',
  'local.delivery.text':
    'Toome kauba kohale Tallinnas, Maardus, Viimsis, Rae ja Jõelähtme vallas, kogu Harjumaal ja mujal Eestis. Laadime maha tagaluuktõstuki ja alusekäruga või kraanaga autolt.',
  'local.wholesale.title': 'Hulgi täisautokoormaga',
  'local.wholesale.text':
    'Alates {min} tonnist Eestisse, Baltikumi ja mujale EL-i, iga partiiga kvaliteedipass. Hulgihinna ütleme päringu peale.',

  // --- Wood pellet FAQ (landing page) --------------------------------------
  // {price6}, {price8}, {perTon}, {min}, {vatNote} and the spec placeholders
  // are filled in by src/config/copy.ts from pricing.ts and the values above.
  'faq.eyebrow': 'KKK',
  'faq.title': 'Korduma kippuvad küsimused pelletite kohta',
  'faq.search': 'Otsi küsimuste seast',
  'faq.noResults': 'Midagi ei leitud. Proovige teist sõna või küsige meilt otse.',
  'faq.topic.all': 'Kõik',
  'faq.topic.products': 'Tooted ja tehnika',
  'faq.topic.price': 'Hind ja pakend',
  'faq.topic.storage': 'Hoiustamine',
  'faq.topic.delivery': 'Tarne',
  'faq.q1': 'Kas valida 6 mm või 8 mm pelletid?',
  'faq.a1':
    'Mõlemad on sama ENplus A1 kvaliteediga: kütteväärtus {calorific}, tuhasisaldus {ash} ja niiskusesisaldus {moisture}. Erinevus on läbimõõdus. 6 mm pelletid on universaalne valik kodukateldele, pelletikaminatele ja väiksematele süsteemidele, 8 mm pelletid sobivad suurematele katlamajadele, tööstuslikele põletitele ja mahukale tarbimisele. Kahtluse korral kontrollige, millist läbimõõtu Teie katla tootja soovitab.',
  'faq.q2': 'Mida tähendab ENplus A1?',
  'faq.a2':
    'ENplus on Euroopa puidugraanulite kvaliteedisertifikaat ja A1 on selle kõrgeim kvaliteediklass. See tähendab ühtlast läbimõõtu, kõrget tihedust, madalat tuhasisaldust ja minimaalset peenosakeste sisaldust — pelletid põlevad puhtalt ning katel ja korsten püsivad puhtana.',
  'faq.q3': 'Mis on pelletite hind?',
  'faq.a3':
    '6 mm ENplus A1 pelletid maksavad {price6} ja 8 mm pelletid {price8} {perTon}; see on jaehind alates 1 alusest või Big Bagist. {vatNote} Alates {min} tonnist (täisautokoorem) teeme eraldi hulgipakkumise. Täpse pakkumise saamiseks andke teada kogus, pakend ja tarneaadress.',
  'faq.q4': 'Kas osta 15 kg kotid või Big Bag?',
  'faq.a4':
    '15 kg kotid tarnitakse alustel: 65 kotti, kokku 975 kg alusel, termokile all ja ilmastikukindlalt. Neid on mugav käsitseda ja ladustada, mistõttu sobivad need ideaalselt eramajadele. 1000 kg Big Bag on tõstesangade ja põhjaluugiga suurkott ning parim valik suurema koguse soodsaks ladustamiseks.',
  'faq.q5': 'Kuidas pelleteid hoida?',
  'faq.a5':
    'Hoidke pelleteid kuivas: niiskus kahjustab pelleteid ja vähendab nende kütteväärtust. Meie alused on kile all ja ilmastikukindlad, kuid avatud kotte ja Big Bage tasub hoida siseruumis või katuse all.',
  'faq.q6': 'Kuhu te pelleteid tarnite?',
  'faq.a6':
    'Toome pelletid koos mahalaadimisega kohale Tallinnas (sh Lasnamäel), kogu Harjumaal ja üle Eesti, alates 1 alusest. Kauba saab ka ise peale võtta Loo laost ({street}), 3 minuti sõidu kaugusel Tallinna piirist. Täisautokoormad (24 t) ja konteinerid saadame Baltikumi ja mis tahes muusse riiki.',
  'faq.q7': 'Kas pelletid sisaldavad lisaaineid?',
  'faq.a7':
    'Ei. Pelletid pressitakse värskest okaspuidu saepurust (mänd, kuusk) ilma liimide, sideainete ja keemiliste lisaaineteta — see on 100% looduslik ja taastuv kütus.',

  // --- Contact -------------------------------------------------------------
  'contact.eyebrow': 'Kontakt',
  'contact.title': 'Küsige personaalset pakkumist',
  'contact.subtitle':
    'Kirjutage meile soovitud kogus ja tarneaadress ning vastame Teile hinnapakkumisega ühe tööpäeva jooksul.',
  'contact.form.legend': 'Päringu vorm',
  'contact.form.name': 'Nimi',
  'contact.form.namePlaceholder': 'Teie nimi või ettevõtte nimi',
  'contact.form.email': 'E-post',
  'contact.form.emailPlaceholder': 'teie@email.ee',
  'contact.form.phone': 'Telefon',
  'contact.form.phonePlaceholder': '+372 5123 4567',
  'contact.form.message': 'Sõnum',
  'contact.form.messagePlaceholder': 'Soovitud kogus, pakend (15 kg kotid / Big Bag) ja tarneaadress…',
  'contact.form.optional': 'valikuline',
  'contact.form.submit': 'Saada päring',
  'contact.form.sending': 'Saadan…',
  'contact.form.success': 'Aitäh! Teie päring on saadetud. Võtame Teiega ühendust ühe tööpäeva jooksul.',
  'contact.form.error': 'Saatmine ebaõnnestus. Palun proovige uuesti või helistage meile otse.',
  'contact.form.errorRequired': 'See väli on kohustuslik',
  'contact.form.errorEmail': 'Palun sisestage korrektne e-posti aadress',
  'contact.form.consent': 'Nõustun, et minu andmeid töödeldakse päringule vastamiseks.',
  'contact.form.privacyLink': 'Privaatsuspoliitika',
  'contact.info.title': 'Kontaktandmed',
  'contact.info.phone': 'Telefon',
  'contact.info.email': 'E-post',
  'contact.info.address': 'Aadress',
  'contact.info.hours': 'Lahtiolekuajad',
  'contact.info.hoursValue': 'E–R 9:00–17:00',
  'contact.info.company': 'Ettevõte',
  'contact.info.regCode': 'Registrikood',
  'contact.info.vat': 'KMKR number',
  'contact.info.country': 'Eesti',
  'contact.whatsapp': 'Kirjuta WhatsAppis',
  'contact.quick.call': 'Helista',
  'contact.quick.email': 'Kirjuta e-kiri',
  'contact.role.legend': 'Kes te olete?',
  'contact.role.private': 'Eraklient',
  'contact.role.company': 'Ettevõte (KMKR)',
  'contact.warehouse.title': 'Ladu Loos, Tallinna piiril',
  'contact.warehouse.text':
    'Tellimuse saab ise peale võtta alates 1 alusest: ladu on 3 minuti sõidu kaugusel Tallinna piirist ja Lasnamäelt. Toome kauba ka kohale Tallinnas ja kogu Harjumaal.',
  'contact.warehouse.map': 'Ava kaardil',
  'bar.call': 'Helista',
  'contact.whatsappMessage':
    'Tere! Sooviksin küsida pakkumist pelletite kohta.',

  // --- Order card and order form -------------------------------------------
  'order.stock': 'Laos Loos',
  'order.quick': 'Esita tellimus',
  'order.whatsappMessage': 'Tere! Soovin tellida: {product}.',
  'order.eyebrow': 'Tellimus',
  'order.title': 'Arvutage hind ja tellige',
  'order.subtitle':
    'Valige toode ja kogus ning näete kohe kauba hinda. Kinnitame tellimuse ja tarne ühe tööpäeva jooksul.',
  'order.product': 'Toode',
  'order.quantity': 'Kogus',
  'order.format.bags': 'Alus {palletKg} kg ({bags} × {bagKg} kg)',
  'order.format.bigbag': 'Big Bag {bigBagKg} kg',
  'order.format.pallet': 'Alus {peatPalletKg} kg ({packs})',
  'order.format.tons': 'Tonnides',
  'order.method': 'Kättesaamine',
  'order.pickup': 'Tulen ise järele: {street}, Loo',
  'order.delivery': 'Tarne aadressile',
  'order.address': 'Tarneaadress',
  'order.addressPlaceholder': 'Tänav, maja, linn või vald',
  'order.contactHint': 'Telefon või e-post, ühest piisab.',
  'order.total': 'Kauba hind',
  'order.deliveryNote': 'Tarne hinna ütleme vastuses.',
  'order.wholesaleTotal': 'Hulgihind päringu alusel',
  'order.submit': 'Saada tellimus',

  // --- Footer --------------------------------------------------------------
  'footer.tagline':
    'Premium pelletid Eestist. ENplus A1 kvaliteet, usaldusväärne tarne ja aus hinnastamine.',
  'footer.navTitle': 'Navigatsioon',
  'footer.contactTitle': 'Kontakt',
  'footer.legalTitle': 'Õiguslik teave',
  'footer.privacy': 'Privaatsuspoliitika',
  'footer.rights': 'Kõik õigused kaitstud.',
  'footer.visitsTotal': 'Külastusi kokku',
  'footer.visitsToday': 'Täna',
  'footer.socialTitle': 'Jälgi meid',
  'footer.registry': 'Ettevõtte andmed registris',

  // --- Privacy policy page -------------------------------------------------
  'privacy.meta.title': 'Privaatsuspoliitika | KR Wood',
  'privacy.meta.description':
    'KR Wood privaatsuspoliitika — kuidas me kogume, kasutame ja kaitseme Teie isikuandmeid vastavalt GDPR-ile.',
  'privacy.title': 'Privaatsuspoliitika',
  'privacy.updated': 'Viimati uuendatud',
  'privacy.intro':
    'KR Wood austab Teie privaatsust ja töötleb isikuandmeid kooskõlas Euroopa Liidu isikuandmete kaitse üldmäärusega (GDPR). Käesolev poliitika selgitab, milliseid andmeid me kogume ja kuidas neid kasutame.',
  'privacy.s1.title': 'Milliseid andmeid me kogume',
  'privacy.s1.body':
    'Kui täidate kontakti- või tellimisvormi, kogume Teie nime, e-posti aadressi, telefoninumbri, sõnumi sisu ja tellimuse andmed, sealhulgas tarneaadressi. Neid andmeid esitate Te vabatahtlikult.',
  'privacy.s2.title': 'Kuidas me andmeid kasutame',
  'privacy.s2.body':
    'Kasutame Teie andmeid ainult selleks, et vastata Teie päringule, koostada hinnapakkumine ja täita võimalikku tellimust. Me ei kasuta Teie andmeid turunduseks ilma Teie eraldi nõusolekuta.',
  'privacy.s3.title': 'Andmete jagamine',
  'privacy.s3.body':
    'Me ei müü ega rendi Teie isikuandmeid kolmandatele isikutele. Andmeid võidakse jagada üksnes tarnepartneritega tellimuse täitmiseks või ametiasutustega, kui seadus seda nõuab.',
  'privacy.s4.title': 'Andmete säilitamine',
  'privacy.s4.body':
    'Säilitame päringute andmeid kuni 24 kuud viimasest kontaktist, misjärel need kustutatakse. Raamatupidamisdokumente säilitame seaduses ettenähtud tähtaja jooksul.',
  'privacy.s5.title': 'Küpsised',
  // Shown when no third-party analytics is enabled.
  'privacy.s5.body':
    'See veebisait on staatiline ega kasuta jälgimisküpsiseid ega kolmandate osapoolte analüütikat. Kirjatüübid on serveeritud meie enda serverist, mistõttu Teie andmeid välistele teenustele ei edastata. Jaluses olev külastusloendur töötab meie enda serveris ja salvestab ainult koondarvud; sama külastuse kahekordse loendamise vältimiseks kasutab see Teie brauseri sessioonimälu ega salvesta isikuandmeid.',
  // Shown instead of the above as soon as a token is set in src/config/analytics.ts.
  'privacy.s5.titleAnalytics': 'Küpsised ja analüütika',
  'privacy.s5.bodyAnalytics':
    'See veebisait ei kasuta jälgimisküpsiseid. Külastajate arvu mõõtmiseks kasutame Cloudflare Web Analyticsit, mis ei sea küpsiseid, ei koosta külastajaprofiile ega jälgi Teid teistel veebisaitidel — kogutakse üksnes koondnäitajaid, näiteks lehevaatamiste arv ja ligikaudne asukoht riigi täpsusega. Volitatud töötleja on Cloudflare, Inc. (USA). Kirjatüübid on serveeritud meie enda serverist. Jaluses olev külastusloendur töötab meie enda serveris ja salvestab ainult koondarvud.',
  'privacy.s6.title': 'Teie õigused',
  'privacy.s6.body':
    'Teil on õigus nõuda ligipääsu oma andmetele, nende parandamist või kustutamist, samuti töötlemise piiramist ja andmete ülekandmist. Nende õiguste kasutamiseks võtke meiega ühendust alltoodud e-posti aadressil.',
  'privacy.s7.title': 'Kontakt',
  'privacy.s7.body':
    'Privaatsusega seotud küsimustes kirjutage meile aadressil:',
  'privacy.back': 'Tagasi avalehele',

  // --- Lignin pellets landing page ----------------------------------------
  'nav.lignin': 'Ligniini pelletid',

  'lignin.meta.title': 'Ligniini pelletid 8 mm | Big Bag 1000 kg | KR Wood',
  'lignin.meta.description':
    'Ligniini pelletid 8 mm, 1000 kg suurkottides. Kõrge kütteväärtusega biokütus ja tööstuslik tooraine asfaldi, betooni ja keemiatööstuse jaoks.',
  'lignin.meta.imageAlt':
    'Ligniini pelletid 8 mm hunnikus tumedal puitpinnal, kõrval klaasist näidisepurk',

  'lignin.hero.badge': '8 mm · Big Bag 1000 kg',
  'lignin.hero.title': 'Ligniini pelletid',
  'lignin.hero.titleAccent': 'Energiarikas kütus ja tööstuslik tooraine',
  'lignin.answer.text':
    'KR-Wood OÜ müüb kõrge kütteväärtusega 8 mm ligniini pelleteid hinnaga {price} tonn (sisaldab {vat}% käibemaksu) tööstuslikes Big Bag kottides, {bigBagKg} kg. Kütteväärtus on {calorific}, tuhasisaldus {ash} ja niiskusesisaldus {moisture}. Väljastame alates 1 Big Bagist Loo laost ({street}, Tallinna piiril), hulgi tarnime {min}-tonniste täisautokoormatena.',

  'lignin.overview.eyebrow': 'Toote ülevaade',
  'lignin.overview.title': 'Mis on ligniini pelletid',
  'lignin.overview.p1':
    'Ligniin on tselluloosi järel maailma levinuim orgaaniline polümeer. See seob taimekiud omavahel ja muudab puidu jäigaks. Tselluloositööstuse ja biorafineerimise kõrvalsaadusena eraldatuna sisaldab ligniin märgatavalt rohkem energiat kui teda ümbritsev tselluloos — just see teeb temast väärtusliku kütuse.',
  'lignin.overview.p2':
    'Võimalik, et kasutate ligniini juba praegu, ise seda teadmata. Tavaliste puidugraanulite tootmisel kasutatakse ligniini sageli loodusliku sideainena tärklise asemel: kuumus ja rõhk pehmendavad puidu enda ligniini, mis seejärel tahkub ja hoiab graanuli koos. Sünteetilist liimi pole vaja. Käesolev toode koondab sama aine eraldi pelletiks.',

  'lignin.benefits.title': 'Peamised eelised',
  'lignin.benefits.b1.title': 'Kõrgem kütteväärtus',
  'lignin.benefits.b1.text':
    'Ligniin sisaldab kilogrammi kohta rohkem energiat kui tselluloos, seega annab iga tonn rohkem soojust kui tavalised puidugraanulid.',
  'lignin.benefits.b2.title': 'Valmis suuremahuliseks logistikaks',
  'lignin.benefits.b2.text':
    '1000 kg suurkotid tõstesangadega liiguvad tõstuki ja teleskooplaaduriga — käsitsi tõstmist ega aluste lahtivõtmist pole vaja.',
  'lignin.benefits.b3.title': 'Kahesuguse otstarbega materjal',
  'lignin.benefits.b3.text':
    'Sama toode sobib nii tahke biokütusena kui ka toorainena ehitus-, keemia- ja põllumajandustööstusele.',
  'lignin.benefits.b4.title': 'Taastuv kõrvalsaadus',
  'lignin.benefits.b4.text':
    'Ligniin saadakse olemasolevatest tööstusvoogudest, mitte kütuseks kasvatatud puidust — seega ei lisandu survet metsadele.',

  'lignin.audience.title': 'Kellele see sobib',
  'lignin.audience.a1': 'Tööstuslikud katlamajad ja koostootmisjaamad, kes otsivad tonni kohta suuremat energiatihedust',
  'lignin.audience.a2': 'Asfalditehased ja betoonitootjad, kes kasutavad ligniini modifikaatori või plastifikaatorina',
  'lignin.audience.a3': 'Keemia- ja biorafineerimisettevõtted, kes hangivad ligniini toorainena',
  'lignin.audience.a4': 'Põllumajandus- ja söödatootjad, kes valmistavad sorbente ja mullaparandajaid',
  'lignin.limit.i1': 'Kodustele kaminatele ja ahjudele',
  'lignin.limit.i2':
    'Kodustele pelletikateldele: tuhasisaldus {ash} vajab mehaanilise puhastusega põletit',

  'lignin.specs.title': 'Tehnilised andmed',
  'lignin.specs.subtitle':
    'Tarnime ühes standardformaadis. Küsige iga tarne juurde täielikku analüüsisertifikaati.',
  'lignin.row.packaging': 'Pakend',
  'lignin.row.origin': 'Tooraine',
  'lignin.value.diameter': '8 mm',
  'lignin.value.length': '10–40 mm',
  'lignin.value.packaging': 'Big Bag 1000 kg',
  'lignin.value.calorific': '≥ 5,0 kWh/kg',
  'lignin.value.moisture': '≤ 10 %',
  'lignin.value.ash': '≤ 3 %',
  'lignin.value.density': '≥ 600 kg/m³',
  'lignin.value.origin': 'Puidupõhine ligniin',
  'lignin.specs.note':
    'Väärtused on selle klassi tüüpilised näitajad. Täpsed andmed kinnitatakse iga partii kohta kaasasolevas analüüsisertifikaadis.',

  'lignin.apps.eyebrow': 'Rohkem kui küte',
  'lignin.apps.title': 'Ligniini alternatiivsed tööstuslikud kasutusalad',
  'lignin.apps.subtitle':
    'Ligniin on platvormmaterjal. Selle fenoolne struktuur, siduvusvõime ja hüdrofoobsus teevad temast kasuliku tooraine kaugelt väljaspool energeetikat.',

  'lignin.apps.roads.title': 'Teedeehitus, asfalt ja bituumen',
  'lignin.apps.roads.lead':
    'Ligniini kiireimini kasvav kasutusala. Bituumenile ja teekattele lisatuna asendab see osaliselt naftapõhist sideainet ja toimib antioksüdandina.',
  'lignin.apps.roads.i1': 'Suurendab teekatte vastupidavust ja kasutusiga',
  'lignin.apps.roads.i2': 'Kaitseb pragunemise eest ja aeglustab bituumeni vananemist',
  'lignin.apps.roads.i3': 'Parandab vastupidavust temperatuurikõikumistele ja termilisele pingele',

  'lignin.apps.concrete.title': 'Betoon ja ehitusmaterjalid',
  'lignin.apps.concrete.i1': 'Lignosulfonaadid toimivad plastifikaatorina, suurendades betooni tugevust',
  'lignin.apps.concrete.i2': 'Vähendab segu veevajadust, säilitades töödeldavuse',
  'lignin.apps.concrete.i3': 'Kasutatakse sideainena plaatide ja komposiitide tootmisel',

  'lignin.apps.agri.title': 'Põllumajandus ja loomakasvatus',
  'lignin.apps.agri.i1': 'Enterosorbendid loomadele — seovad ja eemaldavad söödast mükotoksiine',
  'lignin.apps.agri.i2': 'Väetised ja mullaparandajad — parandavad mulla struktuuri, õhustatust ja niiskuse sidumist',
  'lignin.apps.agri.i3': 'Agrokeemia — dispergaator pestitsiidide koostises',

  'lignin.apps.chem.title': 'Keemiatööstus',
  'lignin.apps.chem.i1': 'Vanilliini tootmine',
  'lignin.apps.chem.i2': 'Plastid ja vaigud, asendades mürgist fenooli',
  'lignin.apps.chem.i3': 'Süsinikkiu lähteaine',
  'lignin.apps.chem.i4': 'Aktiivsüsi',

  'lignin.apps.oil.title': 'Naftatootmine ja metallurgia',
  'lignin.apps.oil.i1': 'Lisand puurimisvedelikes',
  'lignin.apps.oil.i2': 'Sideaine valuvormisegudes',

  'lignin.apps.eco.title': 'Ökoloogia ja reostustõrje',
  'lignin.apps.eco.i1':
    'Naftareostuse likvideerimine — ligniin toimib hüdrofoobse sorbendina, sidudes süsivesinikke nii vees kui pinnases',

  // {price}, {perTon}, {vatNote} and the spec placeholders are filled in by
  // src/config/copy.ts from pricing.ts and the values above.
  'lignin.faq.eyebrow': 'KKK',
  'lignin.faq.title': 'Korduma kippuvad küsimused ligniini pelletite kohta',
  'lignin.faq.q1': 'Mis on ligniini pelletid?',
  'lignin.faq.a1':
    'Ligniini pelletid on 8 mm läbimõõduga pelletid, mis on pressitud ligniinist — looduslikust polümeerist, mis seob puidukiud omavahel ja annab puidule jäikuse. Ligniin eraldatakse tselluloositööstuse ja biorafineerimise kõrvalsaadusena ning see sisaldab kilogrammi kohta rohkem energiat kui teda ümbritsev tselluloos.',
  'lignin.faq.q2': 'Mille poolest erinevad ligniini pelletid tavalistest puidugraanulitest?',
  'lignin.faq.a2':
    'Ligniini pelletite kütteväärtus on {calorific}, ENplus A1 puidugraanulitel {pelletCalorific}, seega annab iga tonn rohkem soojust. Tuhasisaldus on seevastu kõrgem: ligniini pelletitel {ash}, puidugraanulitel {pelletAsh}. Ligniini pelleteid tarnitakse ainult 1000 kg suurkottides ning neid kasutatakse lisaks kütusele ka tööstusliku toorainena.',
  'lignin.faq.q3': 'Kellele ligniini pelletid sobivad?',
  'lignin.faq.a3':
    'Eelkõige tööstuslikele katlamajadele ja koostootmisjaamadele, kes soovivad tonni kohta suuremat energiatihedust. Toorainena kasutavad ligniini ka asfaldi- ja betoonitootjad, keemia- ja biorafineerimisettevõtted ning põllumajandus- ja söödatootjad.',
  'lignin.faq.q4': 'Milleks kasutatakse ligniini peale kütmise?',
  'lignin.faq.a4':
    'Bituumenile ja asfaldile lisatuna pikendab ligniin teekatte eluiga ja aeglustab bituumeni vananemist. Lignosulfonaadid toimivad betoonis plastifikaatorina. Ligniinist valmistatakse ka loomadele mõeldud enterosorbente, mullaparandajaid, vanilliini, vaike, süsinikkiudu ja aktiivsütt; seda kasutatakse puurimisvedelikes, valuvormisegudes ja naftareostuse likvideerimisel.',
  'lignin.faq.q5': 'Kuidas ligniini pelleteid tarnitakse?',
  'lignin.faq.a5':
    'Ligniini pelleteid tarnitakse 1000 kg suurkottides (Big Bag), millel on tõstesangad: neid liigutatakse tõstuki või teleskooplaaduriga. Alates 1 Big Bagist saab kauba ise peale võtta Loo laost Tallinna piiril või tellida kohale Tallinnas, Harjumaal ja üle Eesti. Täisautokoormad alates {min} tonnist saadame ka Baltikumi ja mujale Euroopasse.',
  'lignin.faq.q6': 'Kui palju ligniini pelletid maksavad?',
  'lignin.faq.a6':
    'Ligniini pelletite jaehind on {price} {perTon}, alates 1 Big Bagist. {vatNote} Alates {min} tonnist (täisautokoorem) teeme hulgipakkumise. Täpse pakkumise saamiseks andke teada soovitud kogus ja tarneaadress.',
  'lignin.faq.q7': 'Kas tarnega on kaasas analüüsisertifikaat?',
  'lignin.faq.a7':
    'Jah. Tehnilises tabelis toodud väärtused on selle klassi tüüpilised näitajad; täpsed andmed kinnitatakse iga partii kohta kaasasolevas analüüsisertifikaadis.',


  // --- Peat briquettes landing page ----------------------------------------
  // {calorific}, {moisture}, {gas}, {equiv}, {burn}, {woodCalorific}, {packaging},
  // {calcium} and {ph} are filled in by src/config/copy.ts from the values
  // below and src/config/peatAsh.ts, so an answer cannot contradict the tables.
  // {price}, {perTon} and {vatNote} come from src/config/pricing.ts.
  //
  // Reference figures (net calorific value), Estonian methodology for the
  // energy performance of buildings, annex 4 "Kütuste tarbimisaine alumised
  // kütteväärtused": peat briquettes (moisture ≤ 20 %) 4.2 kWh/kg, wood
  // briquettes (moisture ≤ 12 %) 4.6 kWh/kg — the FAQ compares the two — natural
  // gas 9.3 kWh/m³ — https://www.riigiteataja.ee/aktilisa/1181/0201/2001/MKM_m63_lisa4.pdf
  // 1 t = 4,200 kWh ≈ 450 m³ of gas; drier briquettes reach the 500 m³ that
  // manufacturers quote. "Up to ~8 h" is the manufacturers' burn time.
  'nav.peat': 'Turbabrikett',

  'peat.meta.title': 'Turbabrikett laos — pikk ja ühtlane põlemine | KR Wood',
  'peat.meta.description':
    'Turbabrikett alates 1 alusest ({peatPalletKg} kg, {price}): pikk ja ühtlane põlemine, {calorific}. Laos Loos, Tallinna piiril; tarne Tallinnas, Harjumaal ja üle Eesti.',

  'peat.hero.title': 'Turbabrikett',
  'peat.hero.titleAccent': 'Pikk ja ühtlane soojus kodule ja tööstusele',
  'peat.answer.text':
    'KR-Wood OÜ müüb pressitud turbabriketti Tallinnas ja üle Eesti hinnaga {price} tonn (sisaldab {vat}% käibemaksu), alusel {peatPalletKg} kg ({packs}). Kütteväärtus on {calorific} ja hõõgumisaeg {burn}. Briketi saab ise peale võtta Loo laost ({street}, Tallinna piiril) või tellida koos mahalaadimisega Tallinnasse, Harjumaale ja üle Eesti.',

  'peat.row.form': 'Kuju',
  'peat.row.burn': 'Põlemisaeg',
  'peat.row.availability': 'Saadavus',
  'peat.row.pallet': 'Alus',
  'peat.row.equiv': '1 tonni energia',
  'peat.value.material': 'Freesturvas',
  'peat.value.form': 'Pressitud brikett, sideaineteta',
  'peat.value.calorific': '≈ 4,2 kWh/kg',
  'peat.value.moisture': '≤ 20 %',
  'peat.value.burn': 'kuni ~8 h',
  'peat.value.woodCalorific': '≈ 4,6 kWh/kg',
  'peat.value.packaging': '96 pakki, kokku 1000 kg',
  'peat.value.palletWeight': '1000 kg',
  'peat.fact.pallet': '96 pakki alusel',
  'peat.value.gas': '9,3 kWh/m³',
  'peat.value.equiv': '450–500 m³',

  'peat.equiv.eyebrow': 'Energiasisaldus',
  'peat.equiv.from': '1 tonn turbabriketti',
  'peat.equiv.to': 'maagaasi',
  'peat.equiv.note':
    'Alumise kütteväärtuse järgi: turbabrikett {calorific} (niiskus {moisture}), maagaas {gas}. Kuivem brikett jõuab ülemise piiri lähedale.',

  'peat.about.eyebrow': 'Toote ülevaade',
  'peat.about.title': 'Mis on turbabrikett ja kuidas see põleb?',
  'peat.about.lead':
    'Turbabrikett on tahke kütus, mis valmistatakse freesturbast: turvas kuivatatakse madala niiskuseni ja pressitakse suure rõhu all ilma liimi ja muude sideaineteta. Süüdatuna põleb see alguses lühikese leegiga ja hõõgub seejärel tunde, andes ühtlast soojust.',
  'peat.about.made.title': 'Kuidas turbabriketti valmistatakse',
  'peat.about.made.text':
    'Turvas on tuhandete aastate jooksul rabades ja soodes kogunenud osaliselt lagunenud taimne aines. Briketi jaoks freesitakse kuivendatud raba pealmine kiht peeneks puruks, mis kuivatatakse esmalt väljal ja seejärel tehases ning pressitakse brikettideks. Rõhu ja kuumuse mõjul seovad turba enda looduslikud ühendid osakesed kokku, nii et brikett püsib koos ilma lisanditeta. Tulemus on palju tihedam kui lahtine turvas või küttepuud — igasse kotti ja laoruumi kuupmeetrisse mahub rohkem energiat.',
  'peat.about.burn.title': 'Kuidas turbabrikett põleb',
  'peat.about.burn.text':
    'Süüdatud brikett eraldab kõigepealt lenduvad gaasid ja põleb lühikese ereda leegiga. Kui need on ära põlenud, tekib hõõguv söekiht, mis põleb aeglaselt väljast sissepoole — see ongi pikk faas, mis soojendab ahju või katelt ühtlaselt. Kuna brikett on tihe ja ühtlane, säilitab see põledes kaua oma kuju ja soojusvõimsus püsib stabiilne. Kui pärast leekide vaibumist õhu juurdevoolu vähendada, hõõgub täis kolle mitu tundi — tootjate andmetel kuni umbes 8 tundi, olenevalt ahjust ja tõmbest.',
  'peat.about.use.title': 'Kuidas turbabrikettidega kütta',
  'peat.about.use.text':
    'Süüdake tuli peenpuude või mõne halu abil ja lisage brikette siis, kui koldes on juba süsi. Laduge need hõredalt, et õhk pääseks ligi, ja sulgege õhuklapp osaliselt, kui leegid on vaibunud — mida vähem õhku, seda pikem põlemine. Turbabrikett sobib puu- või söeküttele mõeldud ahjudesse, pliitidesse, suletud kaminasüdamikesse ja tahkekütusekateldesse; pelletipõletisse see ei sobi.',

  'peat.benefits.title': 'Turbabriketi eelised',
  'peat.benefits.b1.title': 'Pikk põlemisaeg',
  'peat.benefits.b1.text':
    'Üks täitmine hõõgub tunde (tootjate andmetel kuni umbes 8 tundi), nii et ahju võib õhtul täita ja maja püsib soojana hommikuni.',
  'peat.benefits.b2.title': 'Ilma söe terava lõhnata',
  'peat.benefits.b2.text':
    'Erinevalt kivisöest põleb turbabrikett ilma raske ja terava suitsulõhnata.',
  'peat.benefits.b3.title': 'Madal väävlisisaldus',
  'peat.benefits.b3.text':
    'Turvas sisaldab enamikust kivisöe sortidest tunduvalt vähem väävlit. Vähem väävlit tähendab vähem söövitavaid sademeid — see on katlale, ahjule ja korstnale säästlikum.',
  'peat.benefits.b4.title': 'Tuhk sobib aeda',
  'peat.benefits.b4.text':
    'Tuhk on mineraalirikas ja aluseline. Jahtunult võib seda õhukese kihina laotada peenardele ja murule väetise ja mullaparandajana — kui koos brikettidega pole põletatud midagi muud.',
  'peat.benefits.b5.title': 'Palju soojust väikeses mahus',
  'peat.benefits.b5.text':
    'Tonn turbabriketti annab umbes sama palju soojust kui {equiv} maagaasi ning sama soojushulga juures võtavad tihedad briketid vähem laoruumi kui küttepuud.',

  'peat.uses.eyebrow': 'Kasutusalad',
  'peat.uses.title': 'Kus turbabriketti kasutada',
  'peat.uses.subtitle':
    'Kõikjal, kus kolle on mõeldud puu- või söeküttele — eramajast tööstusliku katlamajani.',
  'peat.uses.home.title': 'Kodune kasutus',
  'peat.uses.home.lead':
    'Suurepärane kütus eramajadele ja suvilatele, eriti öösiti, kui loeb pikk ja ühtlane põlemine, mitte kiire leek.',
  'peat.uses.home.i1': 'Ahjud ja pliidid',
  'peat.uses.home.i2': 'Suletud kaminasüdamikud',
  'peat.uses.home.i3': 'Tahkekütusekatlad',
  'peat.uses.industry.title': 'Tööstus ja suurtarbijad',
  'peat.uses.industry.lead': 'Levinud tahkekütus ettevõtetes, millel on oma katlamaja:',
  'peat.uses.industry.i1': 'Linnufarmid',
  'peat.uses.industry.i2': 'Kasvuhooned',
  'peat.uses.industry.i3': 'Telliste- ja tsemenditehased',
  'peat.uses.industry.i4': 'Piima- ja konservitööstused',
  'peat.uses.industry.i5': 'Ujulad ja veekeskused',
  'peat.uses.industry.i6': 'Tööstuslikud ja kohalikud katlamajad',
  'peat.uses.industry.i7': 'Soojuselektrijaamad',
  'peat.limit.i1':
    'Automaatsetele pelletipõletitele ja pelletikaminatele: need vajavad 6 või 8 mm pelleteid',

  'peat.specs.title': 'Tehnilised andmed',
  'peat.specs.subtitle':
    'Turbabriketi tüüpilised näitajad. Küsige pakkumisega koos ka konkreetse partii andmeid.',
  'peat.specs.note':
    'Kütteväärtus ja niiskus on turbabriketi võrdlusväärtused Eesti hoonete energiatõhususe arvutusmetoodikast. Põlemisaeg sõltub ahjust ja tõmbest.',

  // What to do with the ash. {calcium} and {ph} come from src/config/peatAsh.ts.
  // Safety: fire services advise a lidded metal bin outdoors, as embers in ash
  // stay hot for days. Garden use follows the wood-ash guidance (not on
  // acid-loving plants, potatoes or soil at pH 7+); peat ash holds less
  // potassium than wood ash (Luke, Finland), which the analysis confirms.
  'peat.ash.eyebrow': 'Pärast põlemist',
  'peat.ash.title': 'Mida teha tuhaga?',
  'peat.ash.lead':
    'Turbabrikett jätab tuhka rohkem kui puitbrikett, nii et sellega tasub arvestada. Jahtunud tuhk on kaltsiumirikas ja tugevalt aluseline — aias toimib see eelkõige lubjana, mõõdukalt kasutades ka väetisena.',
  'peat.ash.s1.title': 'Laske tuhal ohutult jahtuda',
  'peat.ash.s1.text':
    'Koguge tuhk kaanega metallnõusse ja viige see õue mittepõlevale pinnale, seintest ja puuriidast eemale. Tuhk võib hõõguda veel mitu päeva — ärge pange seda plastnõusse, prügikotti ega paberi sekka enne, kui see on täiesti külm.',
  'peat.ash.s2.title': 'Kasutage aias',
  'peat.ash.s2.text':
    'Puistake jahtunud tuhka õhukese kihina happelisele mullale — murule, viljapuude alla, kapsapeenrale ja lillepeenardesse — või lisage seda õhukeste kihtidena komposti. Parim aeg on kevad. Kuni kasutamiseni hoidke tuhka kuivas: vihm uhub toitained välja. Tuhk on söövitav, seega kandke kindaid ja ärge puistake seda tuulega.',
  'peat.ash.s3.title': 'Kuhu mitte panna',
  'peat.ash.s3.text':
    'Mitte happelist mulda armastavate taimede alla (mustikad, jõhvikad, rododendronid, kanarbik), mitte kartulipeenrale enne istutamist — see soodustab kärntõbe — ega mullale, mille pH on juba 7 või kõrgem. Ärge segage tuhka värske sõnniku ega lämmastikväetistega ning ärge kasutage seda üldse, kui koldes on põletatud kivisütt, värvitud puitu, plasti või läikivat paberit.',
  'peat.ash.s4.title': 'Mis üle jääb',
  'peat.ash.s4.text':
    'Talvel sobib külm tuhk ka libedale teele libisemise vastu. Kasutamata jäänud tuha andke ära oma omavalitsuse jäätmekäitluse reeglite järgi.',
  'peat.ash.table.title': 'Tuha koostis',
  'peat.ash.table.lead':
    'Tootja laborianalüüs turbabriketi põletamisel tekkinud tuha kohta. Silma paistavad kaltsium ({calcium}) ja kõrge pH ({ph}); kaaliumi ja lämmastikku on vähe.',
  'peat.ash.table.note': 'Väärtused on tootja andmed ja võivad partiiti erineda.',
  'peat.ash.row.ash': 'Tuhasisaldus',
  'peat.ash.row.organic': 'Orgaaniline aine',
  'peat.ash.row.carbon': 'Üldsüsinik (C)',
  'peat.ash.row.nitrogen': 'Üldlämmastik (N)',
  'peat.ash.row.phosphorus': 'Üldfosfor (P₂O₅)',
  'peat.ash.row.potassium': 'Üldkaalium (K₂O)',
  'peat.ash.row.calcium': 'Kaltsium (Ca)',
  'peat.ash.row.magnesium': 'Magneesium (Mg)',
  'peat.ash.row.copper': 'Vask (Cu)',
  'peat.ash.row.zinc': 'Tsink (Zn)',
  'peat.ash.row.cobalt': 'Koobalt (Co)',
  'peat.ash.row.nickel': 'Nikkel (Ni)',
  'peat.ash.row.manganese': 'Mangaan (Mn)',
  'peat.ash.row.ph': 'pH',

  'peat.faq.eyebrow': 'KKK',
  'peat.faq.title': 'Korduma kippuvad küsimused turbabriketi kohta',
  'peat.faq.q1': 'Mis on turbabrikett?',
  'peat.faq.a1':
    'Turbabrikett on freesturbast valmistatud tahke kütus: turvas kuivatatakse ja pressitakse suure rõhu all tihedateks brikettideks ilma sideaineteta. Selle kütteväärtus on {calorific} ning tonn brikette annab umbes sama palju soojust kui {equiv} maagaasi.',
  'peat.faq.q2': 'Kui kaua turbabrikett põleb?',
  'peat.faq.a2':
    'Kui pärast süttimist õhu juurdevoolu vähendada, hõõgub täis kolle mitu tundi — tootjate andmetel {burn}. Tegelik aeg sõltub ahjust, tõmbest ja sellest, kui täis kolle on.',
  'peat.faq.q3': 'Kas turbabriketti saab põletada pelletikatlas?',
  'peat.faq.a3':
    'Ei. Pelletipõleti söödab kütust automaatselt ja vajab kindla suurusega pelleteid. Turbabrikett on mõeldud käsitsi köetavatele ahjudele, pliitidele, suletud kaminasüdamikele ja tahkekütusekateldele. Pelletikatla jaoks valige meie ENplus A1 puidugraanulid.',
  'peat.faq.q4': 'Turbabrikett või puitbrikett — kumb valida?',
  'peat.faq.a4':
    'Mõlemad sobivad käsitsi köetavatele ahjudele ja tahkekütusekateldele. Puitbrikett annab kilogrammi kohta veidi rohkem soojust ({woodCalorific}, turbabrikett {calorific}), põleb kuumema ja kiirema leegiga ning sellest jääb vähe tuhka. Turbabrikett hõõgub kauem ja ühtlasemalt, nii et see sobib eriti ööseks; tuhka jääb sellest märgatavalt rohkem. Paljud kombineerivad: puitbrikett kiireks soojenemiseks, turbabrikett pika ja ühtlase soojuse hoidmiseks.',
  'peat.faq.q5': 'Kui palju turbabrikett maksab?',
  'peat.faq.a5':
    'Turbabrikett maksab {price} {perTon} (üks kaubaalus: {packaging}); see on jaehind alates 1 alusest. {vatNote} Alates {min} tonnist (täisautokoorem) teeme hulgipakkumise. Turbabrikett on laos, kauba saab ise peale võtta Loo laost või tellida kohale.',
  'peat.faq.q6': 'Kas turbabriketi tuhka võib aias kasutada?',
  'peat.faq.a6':
    'Jah, mõõdukalt. Tuhk on kaltsiumirikas ({calcium}) ja tugevalt aluseline (pH {ph}), nii et aias toimib see eelkõige lubjana; kaaliumi ja lämmastikku on selles vähe. Puistake jahtunud tuhka õhukese kihina happelisele mullale, kuid mitte happelist mulda armastavate taimede ega kartulite alla. Tuhka tekib rohkem kui puitbrikettidest, seega tuleb tuhasahtlit sagedamini tühjendada.',
  'peat.faq.q7': 'Kuidas turbabriketti hoiustada?',
  'peat.faq.a7':
    'Hoidke brikette kuivas ja katuse all, maapinnast eemal — näiteks alusel või riiulil kuuris või katlaruumis. Niiskust imanud brikett annab vähem soojust ja võib mureneda.',

  'peat.faq.q8': 'Kuidas turbabriketti pakitakse?',
  'peat.faq.a8':
    'Turbabrikett tarnitakse pakkidena kaubaalustel: ühel alusel on {packaging}. Pakkumise saamiseks andke teada vajalik kogus ja tarneaadress.',



  // Peat briquette card in the home page's product grid (02.12.2026).
  'specs.peat.desc':
    'Ahjudele ja tahkekütusekateldele: kuivatatud ja suure rõhu all pressitud turvas põleb pikalt ja ühtlaselt, kogu öö.',
  'specs.peat.badge': 'Kauakestev soojus',
  // Pre-fills the contact form's message when a product card's button is used.
  'contact.quote.prefill': 'Soovin hinnapakkumist: {product}.',
  'calc.eyebrow': 'Tellimuse kalkulaator',
  'calc.title': 'Arvutage oma tellimus',
  'calc.subtitle':
    'Valige kütus, pakend ja kogus — näete kohe kogukaalu, pakkide arvu ja ligikaudset soojusenergiat.',
  'calc.fuel': 'Kütus',
  'calc.quantity': 'Kogus (alused / Big Bag)',
  'calc.less': 'Vähem',
  'calc.more': 'Rohkem',
  'calc.result.title': 'Teie tellimus',
  'calc.result.weight': 'Kogukaal',
  'calc.result.packs': 'Pakendeid',
  'calc.result.energy': 'Soojusenergia',
  'calc.result.energyNote': 'Ligikaudu, kütteväärtuse järgi',
  'calc.truck': 'Täisautokoorem (24 t)',
  'calc.unit.bags': '{n} kotti',
  'calc.unit.bigbags': '{n} Big Bag',
  'calc.unit.packs': '{n} pakki',
  'calc.cta': 'Küsi pakkumist selle koguse kohta',
  'calc.summary': '{quantity} {format}: kokku {weight} kg ({packs}).',
  'calc.noscript': 'Kalkulaator vajab JavaScripti. Kirjutage meile — koostame pakkumise.',
} as const;

/* -------------------------------------------------------------------------- */
/* Types derived from the Estonian dictionary                                 */
/* -------------------------------------------------------------------------- */

export type TranslationKey = keyof typeof et;

/** Every locale must implement exactly the keys defined above. */
type Dictionary = Record<TranslationKey, string>;

/* -------------------------------------------------------------------------- */
/* Russian — /ru/                                                             */
/* -------------------------------------------------------------------------- */

// An empty FAQ question is a slot the Russian page does not use: faqEntries()
// in src/config/faq.ts skips it. The brief asks for four or five per product.
const ru: Dictionary = {
  // --- SEO / document meta -------------------------------------------------
  'meta.title': 'Пеллеты и торфяной брикет в Таллинне от 1 поддона | KR Wood',
  'meta.description':
    'Древесные пеллеты 6 и 8 мм ENplus A1, торфяной брикет и лигниновые пеллеты в Таллинне. Самовывоз в Лоо от 1 поддона, доставка по Эстонии, опт от {min} т.',
  'meta.ogAlt': 'Древесные пеллеты KR Wood',

  // --- Accessibility -------------------------------------------------------
  'a11y.skipToContent': 'Перейти к содержанию',
  'a11y.openMenu': 'Открыть меню',
  'a11y.closeMenu': 'Закрыть меню',
  'a11y.chooseLanguage': 'Выбрать язык',
  'a11y.backToTop': 'Наверх',
  'a11y.homepage': 'KR Wood — главная страница',

  // --- Shared labels and units ---------------------------------------------
  'breadcrumb.home': 'Главная',
  'answer.title': 'Кратко о товаре',
  'unit.mm': 'мм',
  'unit.kg': 'кг',
  'unit.t': 'т',
  'unit.kwh': 'кВт·ч',
  'unit.mgkg': 'мг/кг',

  // --- Navigation ----------------------------------------------------------
  'nav.features': 'Преимущества',
  'nav.specs': 'Товары',
  'nav.packaging': 'Фасовка',
  'nav.contact': 'Контакты',
  'nav.cta': 'Запросить цену',

  // --- Hero ----------------------------------------------------------------
  'hero.badge': 'Пеллеты с сертификатом ENplus® A1',
  'hero.title': 'Пеллеты и торфяной брикет',
  'hero.titleAccent': 'в Таллинне — от 1 поддона',
  'hero.subtitle':
    'Древесные пеллеты 6 и 8 мм ENplus® A1, торфяной брикет и лигниновые пеллеты со склада в Лоо, в 3 минутах от Ласнамяэ. Продаём в розницу от 1 поддона и оптом полными фурами от {min} тонн, доставляем по Таллинну, Харьюмаа и всей Эстонии.',
  'hero.ctaPrimary': 'Рассчитать заказ',
  'hero.ctaSecondary': 'Смотреть товары',
  'hero.ctaB2b': 'Опт для предприятий',
  'hero.trustCertified': 'Сертификат',
  'hero.stat1Value': '4,9+',
  'hero.stat1Unit': 'кВт·ч/кг',
  'hero.stat1Label': 'Теплотворность',
  'hero.stat2Value': '< 0,5',
  'hero.stat2Unit': '%',
  'hero.stat2Label': 'Зольность',
  'hero.stat3Value': '< 8',
  'hero.stat3Unit': '%',
  'hero.stat3Label': 'Влажность',

  // --- Features ------------------------------------------------------------
  'features.eyebrow': 'Почему KR Wood',
  'features.title': 'Чистое тепло, на которое можно рассчитывать',
  'features.subtitle':
    'Пеллеты прессуют из свежих опилок хвойных пород без связующих. Каждая партия проходит контроль качества, чтобы ваш котёл работал без сбоев весь отопительный сезон.',
  'features.heat.title': 'Высокая теплотворность',
  'features.heat.text':
    'Больше 4,9 кВт·ч с каждого килограмма: мешок даёт больше тепла, а топлива за сезон уходит заметно меньше.',
  'features.ash.title': 'Мало золы',
  'features.ash.text':
    'Золы меньше 0,5 %: теплообменник и дымоход остаются чистыми, а чистить котёл и выносить золу приходится редко.',
  'features.eco.title': '100% древесина',
  'features.eco.text':
    'Только чистое дерево: без клея, красок и химических добавок. Возобновляемое и CO₂-нейтральное топливо.',
  'features.quality.title': 'Качество ENplus® A1',
  'features.quality.text':
    'Каждая партия отвечает строгому европейскому стандарту: ровный диаметр, высокая плотность и мало мелкой фракции. Шнек подаёт такое топливо равномерно.',

  // --- Specifications ------------------------------------------------------
  'specs.eyebrow': 'Товары',
  'specs.title': 'Цены и характеристики топлива',
  'specs.subtitle':
    'Древесные пеллеты ENplus A1 диаметром 6 и 8 мм, лигниновые пеллеты 8 мм и торфяной брикет. Цены розничные, от 1 поддона или Big Bag; от {min} тонн считаем оптовую цену.',
  'specs.d6.title': 'Древесные пеллеты 6 мм',
  'specs.d6.desc': 'Для бытовых пеллетных котлов, пеллетных каминов и автоматических горелок.',
  'specs.d6.badge': 'Берут чаще всего',
  'nav.pellet6': 'Пеллеты 6 мм',
  'nav.pellet8': 'Пеллеты 8 мм',
  'category.woodPellets': 'Древесные пеллеты',
  'specs.more': 'Подробнее',
  'pellet6.meta.title':
    'Древесные пеллеты 6 мм ENplus A1 в Таллинне — {price}/т (мешки 15 кг и Big Bag) | KR Wood',
  'pellet6.meta.description':
    'Купить древесные пеллеты 6 мм ENplus A1 в Таллинне и Эстонии: {price}/т (с НСО {vat}%). Мешки по {bagKg} кг (поддон {palletKg} кг) или Big Bag {bigBagKg} кг. Зольность {ash}. Самовывоз в Лоо и доставка.',
  'pellet6.hero.title': 'Древесные пеллеты 6 мм ENplus® A1',
  'pellet6.hero.titleAccent': 'в Таллинне и Эстонии',
  'pellet6.answer.text':
    'KR-Wood OÜ предлагает сертифицированные светлые древесные пеллеты 6 мм класса ENplus® A1 по цене {price} за тонну (включая НСО {vat}%) в мешках по {bagKg} кг на поддоне ({bags} = {palletKg} кг) или в Big Bag {bigBagKg} кг. Теплотворность гранул составляет {calorific} при сверхнизкой зольности {ash}. Доступен самовывоз со склада в Лоо ({street}, у границы Таллинна) и доставка по Таллинну, Харьюмаа и всей Эстонии.',
  'pellet6.overview.eyebrow': 'О товаре',
  'pellet6.overview.title': 'Пеллеты 6 мм класса ENplus A1',
  'pellet6.overview.p1':
    'Пеллеты 6 мм прессуют из свежих опилок хвойных пород (сосна, ель) без коры, клея, связующих и химических добавок. ENplus A1 — высший класс европейского сертификата качества древесных пеллет.',
  'pellet6.overview.p2':
    'Диаметр 6 мм — универсальный выбор для бытовых котлов, пеллетных каминов и небольших систем. Если сомневаетесь, посмотрите, какой диаметр рекомендует производитель вашего котла.',
  'pellet6.benefits.title': 'Почему выбирают пеллеты 6 мм',
  'pellet6.specs.title': 'Характеристики пеллет 6 мм',
  'pellet6.specs.subtitle': 'Показатели класса ENplus A1, фасовка и цена за тонну.',
  'pellet6.fit.title': 'Где использовать пеллеты 6 мм',
  'pellet6.fit.i1': 'бытовых пеллетных котлов',
  'pellet6.fit.i2': 'пеллетных каминов',
  'pellet6.fit.i3': 'автоматических пеллетных горелок',
  'pellet6.fit.i4': 'систем отопления частных домов',
  'pellet6.limit.i1': 'котлов, для которых производитель указал пеллеты 8 мм',
  'pellet6.compare.title': 'Пеллеты 6 или 8 мм?',
  'pellet6.compare.lead':
    'Качество одинаковое, ENplus A1: та же теплотворность, зольность и влажность. Различаются диаметр и назначение.',
  'pellet6.compare.use': 'Назначение',
  'pellet6.compare.price': 'Цена за тонну',
  'pellet6.compare.grade': 'Класс качества',
  'pellet6.compare.link': 'Смотреть пеллеты 8 мм',
  'pellet6.faq.eyebrow': 'Вопросы и ответы',
  'pellet6.faq.title': 'Пеллеты 6 мм: частые вопросы',
  'pellet6.faq.q1': 'Сколько стоят пеллеты 6 мм в Таллинне и какая бывает фасовка?',
  'pellet6.faq.a1':
    'Пеллеты 6 мм ENplus® A1 стоят {price} {perTon}. {vatNote} Поддон с мешками по {bagKg} кг ({bags}, {palletKg} кг) — {palletPrice}, Big Bag {bigBagKg} кг — {bigBagPrice}. Мешки удобно носить и хранить дома, Big Bag поднимают погрузчиком или манипулятором.',
  'pellet6.faq.q2': 'Чем хороши пеллеты класса ENplus® A1?',
  'pellet6.faq.a2':
    'Золы в них {ash}, поэтому на горелке не спекается шлак, теплообменник дольше остаётся чистым, а выносить золу приходится редко. Диаметр ровный, мелкой фракции мало — шнек подаёт топливо без заторов.',
  'pellet6.faq.q3': 'Доставляете ли вы пеллеты по Таллинну и можно ли забрать их самому?',
  'pellet6.faq.a3':
    'Да. Привозим по Таллинну, Харьюмаа и всей Эстонии и разгружаем гидробортом с рохлей или манипулятором. Забрать самому можно со склада в Лоо ({street}): он в 3 минутах от границы Таллинна и Ласнамяэ, {hours}, отпускаем от 1 поддона.',
  'pellet6.faq.q4': 'Можно ли купить пеллеты 6 мм оптом?',
  'pellet6.faq.a4':
    'Да, полными фурами от {min} тонн: по Эстонии, странам Балтии и ЕС, с паспортом качества на каждую партию. Оптовую цену называем по запросу.',
  'pellet6.faq.q5': 'Для каких котлов и каминов подходят пеллеты 6 мм?',
  'pellet6.faq.a5':
    'Для бытовых пеллетных котлов, пеллетных каминов и автоматических горелок. Диаметр задаёт производитель оборудования, поэтому перед покупкой проверьте его в инструкции. Если там указано 8 мм, выбирайте пеллеты 8 мм.',
  'pellet6.faq.q6': '',
  'pellet6.faq.a6': '',

  // --- 8 mm pellets page (shares the 6 mm page’s component) -----------------
  'pellet8.meta.title':
    'Древесные пеллеты 8 мм ENplus A1 — купить в Таллинне и Эстонии ({price}/т) | KR Wood',
  'pellet8.meta.description':
    'Древесные пеллеты 8 мм ENplus A1 от KR-Wood OÜ: {price}/т (с НСО {vat}%). Фасовка: мешки {bagKg} кг ({palletKg} кг) или Big Bag {bigBagKg} кг. Для котлов и котельных. Склад в Лоо (Таллинн) и доставка по Эстонии.',
  'pellet8.hero.title': 'Древесные пеллеты 8 мм ENplus® A1 —',
  'pellet8.hero.titleAccent': 'для котлов и котельных',
  'pellet8.answer.text':
    'KR-Wood OÜ поставляет древесные пеллеты 8 мм стандарта ENplus® A1 в Таллинне и по всей Эстонии по цене {price} за тонну (с учётом НСО {vat}%) в мешках по {bagKg} кг (поддон {palletKg} кг) и в Big Bag {bigBagKg} кг. Гранулы из 100% хвойной древесины обеспечивают теплотворность {calorific} и зольность {ash}. Отгрузка от 1 поддона со склада в Лоо ({street}) и доставка с разгрузкой.',
  'pellet8.overview.title': 'Пеллеты 8 мм класса ENplus A1',
  'pellet8.overview.p1':
    'Это та же древесина, только гранула крупнее: свежие опилки сосны и ели, спрессованные без клея, связующих и химических добавок. Класс — ENplus A1, высший в европейском сертификате.',
  'pellet8.overview.p2':
    'Толстая гранула нужна оборудованию, у которого под неё рассчитаны шнек и горелка: мощным котлам, модульным котельным, промышленным горелкам. Перед покупкой загляните в паспорт горелки: допустимый диаметр указан там.',
  'pellet8.benefits.title': 'Почему котельные берут 8 мм',
  'pellet8.benefits.b1.title': 'Столько же тепла, сколько у 6 мм',
  'pellet8.benefits.b1.text':
    'Теплотворность {calorific}. Диаметр на неё не влияет, поэтому расход топлива пересчитывать не нужно.',
  'pellet8.benefits.b2.title': 'Реже останавливать на чистку',
  'pellet8.benefits.b2.text':
    'Зольность {ash}: горелка и теплообменник дольше остаются чистыми, а золы на вывоз мало.',
  'pellet8.benefits.b3.title': 'Легко грузить большими объёмами',
  'pellet8.benefits.b3.text':
    'Big Bag {bigBagKg} кг со стропами поднимает погрузчик, а через нижний клапан пеллеты высыпают прямо в бункер.',
  'pellet8.benefits.b4.title': 'Ровная подача',
  'pellet8.benefits.b4.text':
    'ENplus A1 — это одинаковый диаметр, высокая плотность и мало мелкой фракции, поэтому шнек подаёт топливо без рывков.',
  'pellet8.specs.title': 'Характеристики пеллет 8 мм',
  'pellet8.fit.title': 'Где использовать пеллеты 8 мм',
  'pellet8.fit.i1': 'мощных бытовых и коммерческих пеллетных котлов',
  'pellet8.fit.i2': 'модульных котельных',
  'pellet8.fit.i3': 'промышленных котельных с горелками под 8 мм',
  'pellet8.limit.i1': 'пеллетных каминов и горелок, рассчитанных на 6 мм',
  'pellet8.compare.title': 'Пеллеты 8 или 6 мм?',
  'pellet8.compare.lead':
    'Теплотворность, зольность и влажность одинаковые. Выбор зависит от шнека и паспорта горелки: какой диаметр там указан, такой и берите.',
  'pellet8.compare.link': 'Смотреть пеллеты 6 мм',
  'pellet8.faq.title': 'Пеллеты 8 мм: частые вопросы',
  'pellet8.faq.q1': 'Чем пеллеты 8 мм отличаются от 6 мм?',
  'pellet8.faq.a1':
    'Только диаметром. Обе гранулы класса ENplus® A1: теплотворность {calorific}, зольность {ash}, влажность {moisture}. 8 мм берут для мощных котлов и котельных, 6 мм — для бытовых котлов и пеллетных каминов.',
  'pellet8.faq.q2': 'Сколько стоят пеллеты 8 мм в Big Bag и в мешках по {bagKg} кг?',
  'pellet8.faq.a2':
    'Цена одинаковая в обеих фасовках: {price} {perTon}. {vatNote} Big Bag {bigBagKg} кг стоит {bigBagPrice}, поддон с мешками по {bagKg} кг ({bags}, {palletKg} кг) — {palletPrice}. Цена розничная, от 1 поддона или Big Bag.',
  'pellet8.faq.q3': 'Как получить пеллеты 8 мм: доставка или самовывоз?',
  'pellet8.faq.a3':
    'Возможны оба варианта. Забрать пеллеты можно со склада в Лоо ({street}), в 3 минутах от границы Таллинна и Ласнамяэ, {hours}. Доставляем по Таллинну, Харьюмаа и всей Эстонии, разгружаем гидробортом с рохлей или манипулятором.',
  'pellet8.faq.q4': 'Продаёте ли вы пеллеты 8 мм оптом?',
  'pellet8.faq.a4':
    'Да, полными фурами от {min} тонн: по Эстонии, странам Балтии и ЕС, с паспортом качества на каждую партию. Оптовую цену называем по запросу.',
  'pellet8.faq.q5': 'Как понять, что моему котлу нужны 8 мм?',
  'pellet8.faq.a5':
    'Посмотрите паспорт котла или горелки: производитель указывает там допустимый диаметр гранул. Если написано 6 мм, пеллеты 8 мм не подойдут — шнек может заклинить. Если паспорта нет, уточните диаметр у производителя или продавца котла.',
  'specs.d8.title': 'Древесные пеллеты 8 мм',
  'specs.d8.desc': 'Для мощных котлов, модульных и промышленных котельных с горелками под 8 мм.',
  'specs.d8.badge': 'Для котельных',
  'specs.lignin.title': 'Лигниновые пеллеты 8 мм',
  'specs.lignin.desc':
    'Лигнин — природный полимер, который придаёт древесине прочность, и одна из самых энергоёмких частей биомассы. Пеллеты в Big Bag 1000 кг дают больше тепла, чем обычные древесные, и служат сырьём для многих отраслей.',
  'specs.lignin.badge': 'Энергоёмкое топливо и сырьё',
  'specs.table.param': 'Параметр',
  'specs.table.value': 'Значение',
  'specs.tabs.label': 'Выберите назначение',
  'specs.tabs.all': 'Все товары',
  'specs.tabs.home': 'Для дома',
  'specs.tabs.boiler': 'Для котельных',
  'specs.tabs.industrial': 'Для промышленности',
  'specs.row.diameter': 'Диаметр',
  'specs.row.length': 'Длина',
  'specs.row.calorific': 'Теплотворность',
  'specs.row.ash': 'Зольность',
  'specs.row.moisture': 'Влажность',
  'specs.row.density': 'Насыпная плотность',
  'specs.row.fines': 'Мелкая фракция',
  'specs.row.material': 'Сырьё',
  'specs.value.material': '100% хвойная древесина (сосна, ель)',
  'specs.value.length': '10–40 мм',
  'specs.value.calorific': '≥ 4,9 кВт·ч/кг',
  'specs.value.ash': '≤ 0,5 %',
  'specs.value.moisture': '≤ 8 %',
  'specs.value.density': '≥ 650 кг/м³',
  'specs.value.fines': '≤ 1 %',
  'specs.row.retailPrice': 'Цена (розница)',
  'specs.row.wholesalePrice': 'Цена (опт)',
  'specs.value.retail': '{price} {perTon}, включая НСО {vat}%',
  'specs.value.wholesale': 'По запросу, от {min} тонн (полная фура)',

  // --- Pricing -------------------------------------------------------------
  'price.label': 'Цена',
  'price.perTon': 'за тонну',
  'price.vatIncluded': 'Включая НСО {vat}%',
  'price.netLabel': 'без НСО',
  'price.wholesaleNote': 'Опт от {min} тонн: цена по запросу',
  'price.retail.palletOrBigbag': 'Розничная цена от 1 поддона или Big Bag',
  'price.retail.bigbag': 'Розничная цена от 1 Big Bag',
  'price.retail.pallet': 'Розничная цена от 1 поддона',

  // --- Packaging -----------------------------------------------------------
  'packaging.eyebrow': 'Фасовка',
  'packaging.title': 'Фасовка и доставка',
  'packaging.subtitle':
    'Выберите фасовку под своё место хранения. Все поддоны обёрнуты плёнкой и выдерживают непогоду.',
  'packaging.bags.title': 'Мешки по 15 кг на поддоне',
  'packaging.bags.desc':
    '65 мешков на поддоне, всего 975 кг. Их легко переносить и хранить — удобно для частного дома.',
  'packaging.bags.spec1': '65 мешков × 15 кг',
  'packaging.bags.spec2': '975 кг на поддоне',
  'packaging.bags.spec3': 'Защита термоплёнкой',
  'packaging.bigbag.title': 'Big Bag 1000 кг',
  'packaging.bigbag.desc':
    'Мягкий контейнер с грузоподъёмными стропами и нижним разгрузочным клапаном. Удобен, когда нужен большой запас.',
  'packaging.bigbag.spec1': 'Мягкий контейнер на 1000 кг',
  'packaging.bigbag.spec2': 'Грузоподъёмные стропы',
  'packaging.bigbag.spec3': 'Нижний разгрузочный клапан',
  'packaging.delivery.title': 'Доставка и экспорт',
  'packaging.delivery.desc':
    'Привозим по Таллинну (включая Ласнамяэ), Харьюмаа и всей Эстонии от 1 поддона, с разгрузкой. Забрать самому можно со склада в Лоо, в 3 минутах от границы Таллинна. Полные фуры и контейнеры отправляем в страны Балтии, ЕС и дальше.',
  'packaging.delivery.spec1': 'Таллинн, Харьюмаа и вся Эстония',
  'packaging.delivery.spec2': 'Страны Балтии и ЕС',
  'packaging.delivery.spec3': 'Полные фуры от 24 тонн',
  'packaging.cta': 'Запросить цену',

  // --- Where a product fits, fuel comparison, pickup and delivery -----------
  'fit.yes': 'Подходит для',
  'fit.no': 'Не подходит для',
  'fit.limit.woodStoves':
    'дровяных печей и каминов без пеллетной горелки — для них есть торфяной брикет',
  'compare.eyebrow': 'Сравнение',
  'compare.title': 'Сравнение четырёх видов топлива',
  'compare.lead':
    'Пеллеты, лигнин и торфяной брикет в одной таблице: цена, фасовка, теплотворность и подходящее оборудование. Цены розничные, от 1 поддона или Big Bag.',
  'compare.col.fuel': 'Вид топлива',
  'compare.col.price': 'Цена (с НСО {vat}%)',
  'compare.col.use': 'Для какого оборудования подходит',
  'compare.peatAsh': 'Выше, чем у пеллет',
  'compare.use.pellet6': 'Бытовые пеллетные котлы, пеллетные камины, автоматические горелки',
  'compare.use.pellet8': 'Мощные пеллетные котлы, модульные и промышленные котельные',
  'compare.use.lignin': 'Промышленные твердотопливные и пеллетные котлы, ТЭЦ',
  'compare.use.peat':
    'Дровяные печи и плиты, закрытые каминные топки, банные печи, твердотопливные котлы',
  'local.eyebrow': 'Склад и доставка',
  'local.title': 'Самовывоз у границы Таллинна (Лоо) и доставка по Харьюмаа',
  'local.pickup.title': 'Самовывоз со склада',
  'local.pickup.text':
    '{street}, Лоо — 3 минуты от границы Таллинна и Ласнамяэ. Отпускаем от 1 поддона или Big Bag, {hours}.',
  'local.delivery.title': 'Доставка с разгрузкой',
  'local.delivery.text':
    'Привозим в Таллинн, Маарду, Виймси, волости Раэ и Йыэляхтме, по всему Харьюмаа и всей Эстонии. Разгружаем гидробортом с рохлей или манипулятором.',
  'local.wholesale.title': 'Опт полными фурами',
  'local.wholesale.text':
    'От {min} тонн по Эстонии, странам Балтии и ЕС, с паспортом качества на каждую партию. Оптовая цена по запросу.',

  // --- Wood pellet FAQ (landing page) --------------------------------------
  'faq.eyebrow': 'Вопросы и ответы',
  'faq.title': 'Что чаще всего спрашивают о пеллетах',
  'faq.search': 'Поиск по вопросам',
  'faq.noResults': 'Ничего не нашлось. Попробуйте другое слово или спросите нас напрямую.',
  'faq.topic.all': 'Все',
  'faq.topic.products': 'Товары и техника',
  'faq.topic.price': 'Цена и фасовка',
  'faq.topic.storage': 'Хранение',
  'faq.topic.delivery': 'Доставка',
  'faq.q1': 'Какие пеллеты выбрать: 6 или 8 мм?',
  'faq.a1':
    'Качество одинаковое, ENplus® A1: теплотворность {calorific}, зольность {ash}, влажность {moisture}. Разница в диаметре: 6 мм подходят бытовым котлам и пеллетным каминам, 8 мм — мощным котлам и котельным. Нужный диаметр указан в паспорте котла или горелки.',
  'faq.q2': 'Что означает ENplus A1?',
  'faq.a2':
    'ENplus — европейский сертификат качества древесных пеллет, A1 — его высший класс. Он означает ровный диаметр, высокую плотность, мало золы и мелкой фракции: пеллеты горят чисто, а котёл и дымоход дольше остаются чистыми.',
  'faq.q3': 'Сколько стоят пеллеты?',
  'faq.a3':
    'Пеллеты ENplus A1 диаметром 6 мм стоят {price6}, 8 мм — {price8} {perTon}. Это розничная цена от 1 поддона или Big Bag. {vatNote} От {min} тонн (полная фура) считаем оптовую цену по запросу.',
  'faq.q4': 'Что взять: мешки по 15 кг или Big Bag?',
  'faq.a4':
    'Мешки по {bagKg} кг приходят на поддоне: {bags}, {palletKg} кг, под термоплёнкой. Их легко переносить и хранить, поэтому для частного дома они удобнее. Big Bag {bigBagKg} кг со стропами и нижним клапаном подходит, если есть чем его поднять и где хранить большой запас.',
  'faq.q5': 'Как хранить пеллеты?',
  'faq.a5':
    'В сухом месте: влага разрушает гранулы и снижает теплотворность. Поддоны обёрнуты плёнкой и выдерживают непогоду, но открытые мешки и Big Bag держите в помещении или под крышей.',
  'faq.q6': 'Куда вы доставляете пеллеты?',
  'faq.a6':
    'По Таллинну (включая Ласнамяэ), в Маарду, Виймси, Раэ и Йыэляхтме, по всему Харьюмаа и всей Эстонии: от 1 поддона, с разгрузкой. Забрать самому можно в Лоо ({street}), в 3 минутах от границы Таллинна. Полные фуры от {min} тонн отправляем в страны Балтии и ЕС.',
  'faq.q7': 'Есть ли в пеллетах добавки?',
  'faq.a7':
    'Нет. Пеллеты спрессованы из свежих опилок хвойных пород (сосна, ель) без клея, связующих и химических добавок. Это на 100% природное и возобновляемое топливо.',

  // --- Contact -------------------------------------------------------------
  'contact.eyebrow': 'Контакты',
  'contact.title': 'Запросите персональное предложение',
  'contact.subtitle':
    'Напишите, сколько топлива нужно и куда его привезти, — ответим с ценой в течение одного рабочего дня.',
  'contact.form.legend': 'Форма запроса',
  'contact.form.name': 'Имя',
  'contact.form.namePlaceholder': 'Ваше имя или название фирмы',
  'contact.form.email': 'E-mail',
  'contact.form.emailPlaceholder': 'vash@email.ee',
  'contact.form.phone': 'Телефон',
  'contact.form.phonePlaceholder': '+372 5123 4567',
  'contact.form.message': 'Сообщение',
  'contact.form.messagePlaceholder':
    'Сколько нужно, фасовка (мешки 15 кг / Big Bag) и адрес доставки…',
  'contact.form.optional': 'необязательно',
  'contact.form.submit': 'Отправить запрос',
  'contact.form.sending': 'Отправляем…',
  'contact.form.success':
    'Спасибо! Запрос отправлен. Свяжемся с вами в течение одного рабочего дня.',
  'contact.form.error': 'Не удалось отправить. Попробуйте ещё раз или позвоните нам.',
  'contact.form.errorRequired': 'Заполните это поле',
  'contact.form.errorEmail': 'Проверьте адрес e-mail',
  'contact.form.consent': 'Даю согласие на обработку моих данных для ответа на запрос.',
  'contact.form.privacyLink': 'Политика конфиденциальности',
  'contact.info.title': 'Контактные данные',
  'contact.info.phone': 'Телефон',
  'contact.info.email': 'E-mail',
  'contact.info.address': 'Адрес',
  'contact.info.hours': 'Часы работы',
  'contact.info.hoursValue': 'Пн–Пт 9:00–17:00',
  'contact.info.company': 'Предприятие',
  'contact.info.regCode': 'Рег. код',
  'contact.info.vat': 'Номер KMKR',
  'contact.info.country': 'Эстония',
  'contact.whatsapp': 'Написать в WhatsApp',
  'contact.quick.call': 'Позвонить',
  'contact.quick.email': 'Написать e-mail',
  'contact.role.legend': 'Кто вы?',
  'contact.role.private': 'Частный клиент',
  'contact.role.company': 'Предприятие (KMKR)',
  'contact.warehouse.title': 'Склад в Лоо, у границы Таллинна',
  'contact.warehouse.text':
    'Заказ можно забрать самому от 1 поддона: склад в 3 минутах от границы Таллинна и Ласнамяэ. Доставляем по Таллинну и всему Харьюмаа.',
  'contact.warehouse.map': 'Открыть на карте',
  'bar.call': 'Позвонить',
  'contact.whatsappMessage': 'Здравствуйте! Хочу узнать цену на пеллеты.',

  // --- Order card and order form -------------------------------------------
  'order.stock': 'В наличии на складе в Лоо',
  'order.quick': 'Оформить заказ',
  'order.whatsappMessage': 'Здравствуйте! Хочу заказать: {product}.',
  'order.eyebrow': 'Заказ',
  'order.title': 'Рассчитать стоимость и заказать',
  'order.subtitle':
    'Выберите товар и количество — сразу увидите стоимость. Заказ и доставку подтвердим в течение одного рабочего дня.',
  'order.product': 'Товар',
  'order.quantity': 'Количество',
  'order.format.bags': 'Поддон {palletKg} кг ({bags} × {bagKg} кг)',
  'order.format.bigbag': 'Big Bag {bigBagKg} кг',
  'order.format.pallet': 'Поддон {peatPalletKg} кг ({packs})',
  'order.format.tons': 'В тоннах',
  'order.method': 'Способ получения',
  'order.pickup': 'Самовывоз: Лоо, {street}',
  'order.delivery': 'Доставка по адресу',
  'order.address': 'Адрес доставки',
  'order.addressPlaceholder': 'Улица, дом, город или волость',
  'order.contactHint': 'Телефон или e-mail — достаточно одного.',
  'order.total': 'Стоимость товара',
  'order.deliveryNote': 'Стоимость доставки сообщим в ответе.',
  'order.wholesaleTotal': 'Оптовая цена по запросу',
  'order.submit': 'Отправить заказ',

  // --- Footer --------------------------------------------------------------
  'footer.tagline':
    'Пеллеты ENplus A1, лигниновые пеллеты и торфяной брикет из Эстонии. Надёжная доставка и честные цены.',
  'footer.navTitle': 'Разделы',
  'footer.contactTitle': 'Контакты',
  'footer.legalTitle': 'Правовая информация',
  'footer.privacy': 'Политика конфиденциальности',
  'footer.rights': 'Все права защищены.',
  'footer.visitsTotal': 'Всего посещений',
  'footer.visitsToday': 'Сегодня',
  'footer.socialTitle': 'Мы в соцсетях',
  'footer.registry': 'Данные предприятия в регистре',

  // --- Privacy policy page -------------------------------------------------
  'privacy.meta.title': 'Политика конфиденциальности | KR Wood',
  'privacy.meta.description':
    'Какие персональные данные собирает KR Wood, как их использует и защищает по требованиям GDPR.',
  'privacy.title': 'Политика конфиденциальности',
  'privacy.updated': 'Обновлено',
  'privacy.intro':
    'KR Wood уважает вашу частную жизнь и обрабатывает персональные данные по Общему регламенту ЕС о защите данных (GDPR). Здесь описано, какие данные мы собираем и как их используем.',
  'privacy.s1.title': 'Какие данные мы собираем',
  'privacy.s1.body':
    'Когда вы заполняете форму запроса или заказа, мы получаем ваше имя, адрес e-mail, номер телефона, текст сообщения и данные заказа, включая адрес доставки. Вы передаёте их добровольно.',
  'privacy.s2.title': 'Как мы используем данные',
  'privacy.s2.body':
    'Только чтобы ответить на запрос, подготовить цену и выполнить заказ. Для рекламы мы ваши данные без отдельного согласия не используем.',
  'privacy.s3.title': 'Кому мы передаём данные',
  'privacy.s3.body':
    'Мы не продаём и не сдаём в аренду ваши персональные данные. Передать их можем только партнёрам по доставке для выполнения заказа или государственным органам, если этого требует закон.',
  'privacy.s4.title': 'Сколько мы храним данные',
  'privacy.s4.body':
    'Данные запросов храним до 24 месяцев с последнего контакта, затем удаляем. Бухгалтерские документы храним столько, сколько требует закон.',
  'privacy.s5.title': 'Cookie',
  'privacy.s5.body':
    'Этот сайт статический и не использует ни cookie для слежения, ни стороннюю аналитику. Шрифты загружаются с нашего сервера, поэтому ваши данные внешним службам не передаются. Счётчик посещений внизу страницы работает на нашем сервере и хранит только общие числа; чтобы не посчитать один визит дважды, он использует память сессии браузера и не сохраняет персональных данных.',
  'privacy.s5.titleAnalytics': 'Cookie и аналитика',
  'privacy.s5.bodyAnalytics':
    'Этот сайт не использует cookie для слежения. Посещаемость мы измеряем через Cloudflare Web Analytics: служба не ставит cookie, не составляет профилей и не следит за вами на других сайтах — собираются только общие показатели, например число просмотров и страна посетителя. Обработчик данных — Cloudflare, Inc. (США). Шрифты загружаются с нашего сервера. Счётчик посещений внизу страницы работает на нашем сервере и хранит только общие числа.',
  'privacy.s6.title': 'Ваши права',
  'privacy.s6.body':
    'Вы можете запросить доступ к своим данным, их исправление или удаление, а также ограничение обработки и перенос данных. Для этого напишите нам на адрес, указанный ниже.',
  'privacy.s7.title': 'Контакты',
  'privacy.s7.body': 'По вопросам конфиденциальности пишите на адрес:',
  'privacy.back': 'На главную',

  // --- Lignin pellets landing page ----------------------------------------
  'nav.lignin': 'Лигниновые пеллеты',

  'lignin.meta.title':
    'Лигниновые пеллеты 8 мм (Big Bag {bigBagKg} кг) — {price}/т, высококалорийное биотопливо | KR Wood',
  'lignin.meta.description':
    'Купить лигниновые пеллеты 8 мм в Big Bag {bigBagKg} кг: {price}/т (с НСО {vat}%). Теплотворность {calorific}, зольность {ash}. Для промышленных котлов, ТЭЦ и производства. Поставки по Эстонии и ЕС.',
  'lignin.meta.imageAlt':
    'Горка лигниновых пеллет 8 мм на тёмном деревянном столе, рядом стеклянная банка с образцом',

  'lignin.hero.badge': '8 мм · Big Bag 1000 кг',
  'lignin.hero.title': 'Лигниновые пеллеты 8 мм (Big Bag 1000 кг) —',
  'lignin.hero.titleAccent': 'биотопливо и промышленное сырьё',
  'lignin.answer.text':
    'KR-Wood OÜ продаёт высококалорийные лигниновые пеллеты диаметром 8 мм по цене {price} за тонну (включая НСО {vat}%) в промышленных мешках Big Bag по {bigBagKg} кг. Теплотворность гранул достигает {calorific} при зольности {ash} и влажности {moisture}. Отгрузка со склада в Лоо ({street}, у границы Таллинна) от 1 биг-бэга и оптовые поставки фурами по {min} тонны.',

  'lignin.overview.eyebrow': 'О товаре',
  'lignin.overview.title': 'Что такое лигниновые пеллеты',
  'lignin.overview.p1':
    'Лигнин — второй по распространённости органический полимер на Земле после целлюлозы. Он связывает растительные волокна и делает древесину жёсткой. Это возобновляемый продукт глубокой переработки древесины: его выделяют в целлюлозной промышленности и при биопереработке. Энергии в лигнине заметно больше, чем в целлюлозе, поэтому он ценен как топливо.',
  'lignin.overview.p2':
    'Возможно, вы уже пользуетесь лигнином, сами того не зная. В обычных древесных пеллетах он часто служит природным связующим вместо крахмала: от тепла и давления лигнин самой древесины размягчается, затем застывает и скрепляет гранулу. Синтетический клей не нужен. Здесь то же вещество собрано в отдельные пеллеты.',

  'lignin.benefits.title': 'Главные преимущества',
  'lignin.benefits.b1.title': 'Выше теплотворность',
  'lignin.benefits.b1.text':
    'В килограмме лигнина больше энергии, чем в целлюлозе, поэтому тонна даёт больше тепла, чем обычные древесные пеллеты.',
  'lignin.benefits.b2.title': 'Готовы к большим объёмам',
  'lignin.benefits.b2.text':
    'Big Bag 1000 кг со стропами перевозит вилочный или телескопический погрузчик: не нужно поднимать мешки вручную и разбирать поддоны.',
  'lignin.benefits.b3.title': 'Два назначения',
  'lignin.benefits.b3.text':
    'Один и тот же товар служит и твёрдым биотопливом, и сырьём для строительной, химической и сельскохозяйственной отраслей.',
  'lignin.benefits.b4.title': 'Возобновляемый побочный продукт',
  'lignin.benefits.b4.text':
    'Лигнин получают из уже существующих промышленных потоков, а не из древесины, выращенной на топливо, поэтому нагрузка на леса не растёт.',

  'lignin.audience.title': 'Кому подходят лигниновые пеллеты',
  'lignin.audience.a1':
    'промышленных твердотопливных и пеллетных котлов, ТЭЦ и котельных предприятий: больше энергии на тонну',
  'lignin.audience.a2': 'асфальтовых и бетонных заводов: модификатор битума и пластификатор бетона',
  'lignin.audience.a3': 'химических производств и биопереработки: исходное сырьё',
  'lignin.audience.a4': 'сельского хозяйства и производителей кормов: сорбенты и улучшители почвы',
  'lignin.limit.i1': 'бытовых каминов и печей',
  'lignin.limit.i2':
    'домашних пеллетных котлов: при зольности {ash} нужна горелка с механической очисткой',

  'lignin.specs.title': 'Характеристики лигниновых пеллет',
  'lignin.specs.subtitle':
    'Один стандартный формат: мягкий контейнер Big Bag с грузоподъёмными стропами и нижним разгрузочным клапаном. К каждой партии можно запросить полный сертификат анализа.',
  'lignin.row.packaging': 'Фасовка',
  'lignin.row.origin': 'Сырьё',
  'lignin.value.diameter': '8 мм',
  'lignin.value.length': '10–40 мм',
  'lignin.value.packaging': 'Big Bag 1000 кг',
  'lignin.value.calorific': '≥ 5,0 кВт·ч/кг',
  'lignin.value.moisture': '≤ 10 %',
  'lignin.value.ash': '≤ 3 %',
  'lignin.value.density': '≥ 600 кг/м³',
  'lignin.value.origin': 'Древесный лигнин',
  'lignin.specs.note':
    'Значения типичны для этого класса. Точные данные подтверждает сертификат анализа, приложенный к партии.',

  'lignin.apps.eyebrow': 'Не только отопление',
  'lignin.apps.title': 'Где ещё применяют лигнин',
  'lignin.apps.subtitle':
    'Фенольная структура, способность связывать и водоотталкивающие свойства делают лигнин полезным сырьём далеко за пределами энергетики.',

  'lignin.apps.roads.title': 'Дороги, асфальт и битум',
  'lignin.apps.roads.lead':
    'Самое быстрорастущее применение. В битуме и дорожных покрытиях лигнин частично заменяет нефтяное связующее и работает как антиоксидант.',
  'lignin.apps.roads.i1': 'Повышает прочность и срок службы покрытия',
  'lignin.apps.roads.i2': 'Защищает от трещин и замедляет старение битума',
  'lignin.apps.roads.i3': 'Повышает стойкость к перепадам температуры и термическим нагрузкам',

  'lignin.apps.concrete.title': 'Бетон и стройматериалы',
  'lignin.apps.concrete.i1':
    'Лигносульфонаты работают как пластификатор и повышают прочность бетона',
  'lignin.apps.concrete.i2': 'Снижают потребность смеси в воде, сохраняя удобоукладываемость',
  'lignin.apps.concrete.i3': 'Служат связующим при производстве плит и композитов',

  'lignin.apps.agri.title': 'Сельское хозяйство и животноводство',
  'lignin.apps.agri.i1': 'Энтеросорбенты для животных: связывают и выводят микотоксины из корма',
  'lignin.apps.agri.i2':
    'Удобрения и улучшители почвы: улучшают структуру, воздухообмен и удержание влаги',
  'lignin.apps.agri.i3': 'Агрохимия: диспергатор в составе пестицидов',

  'lignin.apps.chem.title': 'Химическая промышленность',
  'lignin.apps.chem.i1': 'Производство ванилина',
  'lignin.apps.chem.i2': 'Пластики и смолы: замена токсичного фенола',
  'lignin.apps.chem.i3': 'Сырьё для углеродного волокна',
  'lignin.apps.chem.i4': 'Активированный уголь',

  'lignin.apps.oil.title': 'Нефтедобыча и металлургия',
  'lignin.apps.oil.i1': 'Добавка в буровые растворы',
  'lignin.apps.oil.i2': 'Связующее в формовочных смесях',

  'lignin.apps.eco.title': 'Экология и ликвидация разливов',
  'lignin.apps.eco.i1':
    'Ликвидация разливов нефти: лигнин работает как гидрофобный сорбент и связывает углеводороды в воде и почве',

  'lignin.faq.eyebrow': 'Вопросы и ответы',
  'lignin.faq.title': 'Лигниновые пеллеты: частые вопросы',
  'lignin.faq.q1': 'Чем лигниновые пеллеты отличаются от обычных древесных?',
  'lignin.faq.a1':
    'Они калорийнее: {calorific} против {pelletCalorific} у древесных пеллет ENplus A1. Зато золы больше: {ash} против {pelletAsh}. Лигниновые пеллеты продаются только в Big Bag {bigBagKg} кг и служат не только топливом, но и промышленным сырьём.',
  'lignin.faq.q2': 'Подойдут ли лигниновые пеллеты для частного дома?',
  'lignin.faq.a2':
    'Обычно нет. При зольности {ash} горелке нужна механическая очистка, а она бывает у промышленного оборудования. Для дома берите древесные пеллеты 6 мм, для дровяной печи — торфяной брикет.',
  'lignin.faq.q3': 'Как устроен Big Bag {bigBagKg} кг?',
  'lignin.faq.a3':
    'Это мягкий контейнер с грузоподъёмными стропами и нижним разгрузочным клапаном. Его поднимают погрузчиком или манипулятором, а пеллеты высыпают через клапан прямо в бункер.',
  'lignin.faq.q4': 'Можно ли купить лигниновые пеллеты оптом?',
  'lignin.faq.a4':
    'Да, полными фурами от {min} тонн: по Эстонии, странам Балтии и ЕС, с сертификатом анализа на каждую партию. Оптовая цена по запросу. В розницу отпускаем от 1 Big Bag: {price} {perTon}. {vatNote}',
  'lignin.faq.q5': 'Где применяют лигнин, кроме отопления?',
  'lignin.faq.a5':
    'В дорожном битуме он работает как модификатор и замедляет старение, в бетоне — как пластификатор. Из лигнина делают сорбенты, ванилин, смолы, углеродное волокно и улучшители почвы, его добавляют в буровые растворы и применяют при ликвидации разливов нефти.',
  'lignin.faq.q6': '',
  'lignin.faq.a6': '',
  'lignin.faq.q7': '',
  'lignin.faq.a7': '',

  // --- Peat briquettes landing page ----------------------------------------
  'nav.peat': 'Торфяной брикет',

  'peat.meta.title':
    'Торфяной брикет в Таллинне — купить поддон {peatPalletKg} кг ({price}) с доставкой | KR Wood',
  'peat.meta.description':
    'Купить торфяной брикет в Таллинне и Эстонии: {price}/т (с НСО {vat}%), поддон {peatPalletKg} кг ({packs}). Теплотворность {calorific}, тление {burn}. Самовывоз в Лоо ({street}) и доставка.',

  'peat.hero.title': 'Торфяной брикет в Таллинне и Эстонии —',
  'peat.hero.titleAccent': 'поддон 1000 кг',
  'peat.answer.text':
    'KR-Wood OÜ продаёт прессованный торфяной брикет в Таллинне и по всей Эстонии по цене {price} за тонну (включая НСО {vat}%) на поддоне {peatPalletKg} кг ({packs}). Теплотворность топлива — {calorific}, а время длительного тления — {burn}. Забрать брикет можно самовывозом со склада в Лоо ({street}, у границы Таллинна) или заказать доставку с разгрузкой по Таллинну, Харьюмаа и всей Эстонии.',

  'peat.row.form': 'Форма',
  'peat.row.burn': 'Время горения',
  'peat.row.availability': 'Наличие',
  'peat.row.pallet': 'Поддон',
  'peat.row.equiv': 'Энергия 1 тонны',
  'peat.value.material': '100% фрезерный торф',
  'peat.value.form': 'Прессованный брикет без клея и химических добавок',
  'peat.value.calorific': '≈ 4,2 кВт·ч/кг',
  'peat.value.moisture': '≤ 20 %',
  'peat.value.burn': 'до 8 часов',
  'peat.value.woodCalorific': '≈ 4,6 кВт·ч/кг',
  'peat.value.packaging': '96 упаковок, всего 1000 кг',
  'peat.value.palletWeight': '1000 кг',
  'peat.fact.pallet': '96 упаковок на поддоне',
  'peat.value.gas': '9,3 кВт·ч/м³',
  'peat.value.equiv': '450–500 м³',

  'peat.equiv.eyebrow': 'Содержание энергии',
  'peat.equiv.from': '1 тонна торфяного брикета',
  'peat.equiv.to': 'природного газа',
  'peat.equiv.note':
    'По низшей теплоте сгорания: торфяной брикет {calorific} (влажность {moisture}), природный газ {gas}. Чем суше брикет, тем ближе к верхней границе.',

  'peat.about.eyebrow': 'О товаре',
  'peat.about.title': 'Что такое торфяной брикет и как он горит?',
  'peat.about.lead':
    'Торфяной брикет — твёрдое топливо из фрезерного торфа: торф сушат до низкой влажности и прессуют под высоким давлением без клея и других связующих. Сначала он горит коротким пламенем, затем часами тлеет и ровно отдаёт тепло.',
  'peat.about.made.title': 'Как делают торфяной брикет',
  'peat.about.made.text':
    'Торф — частично разложившиеся растения, которые тысячелетиями накапливались в болотах. Для брикета верхний слой осушенного болота фрезеруют в мелкую крошку, сушат сначала в поле, потом на заводе и прессуют. Под давлением и нагревом частицы связывают природные вещества самого торфа, поэтому брикет держит форму без добавок. Он намного плотнее рассыпного торфа и дров: в каждой упаковке и в каждом кубометре склада больше энергии.',
  'peat.about.burn.title': 'Как горит торфяной брикет',
  'peat.about.burn.text':
    'Сначала из брикета выходят летучие газы и сгорают коротким ярким пламенем. Потом остаётся слой углей, который медленно прогорает снаружи внутрь: это и есть долгая фаза, ровно греющая печь или котёл. Брикет плотный и однородный, поэтому долго держит форму, а тепло идёт без скачков. Если после пламени прикрыть подачу воздуха, полная топка тлеет несколько часов: по данным производителей, до 8 часов, в зависимости от печи и тяги.',
  'peat.about.use.title': 'Как топить торфяным брикетом',
  'peat.about.use.text':
    'Разожгите огонь щепой или парой поленьев и добавляйте брикеты, когда в топке появятся угли. Укладывайте их неплотно, чтобы проходил воздух, а когда пламя утихнет, прикройте заслонку: чем меньше воздуха, тем дольше горение. Брикет подходит для печей, плит, закрытых каминных топок и твердотопливных котлов, рассчитанных на дрова или уголь. Для пеллетной горелки он не годится.',

  'peat.benefits.title': 'Преимущества торфяного брикета',
  'peat.benefits.b1.title': 'Горит долго',
  'peat.benefits.b1.text':
    'Одна закладка тлеет часами (по данным производителей, до 8 часов): печь можно заполнить вечером, и дом останется тёплым до утра.',
  'peat.benefits.b2.title': 'Без резкого запаха угля',
  'peat.benefits.b2.text':
    'В отличие от каменного угля, торфяной брикет горит без тяжёлого и едкого запаха дыма.',
  'peat.benefits.b3.title': 'Мало серы',
  'peat.benefits.b3.text':
    'Серы в торфе намного меньше, чем в большинстве сортов каменного угля. Меньше серы — меньше едких отложений, а это щадит котёл, печь и дымоход.',
  'peat.benefits.b4.title': 'Зола пригодится в саду',
  'peat.benefits.b4.text':
    'Зола богата минералами и щелочная. Остывшую золу можно тонким слоем рассыпать на грядках и газоне как удобрение и улучшитель почвы, если вместе с брикетом не сжигали ничего другого.',
  'peat.benefits.b5.title': 'Много тепла в малом объёме',
  'peat.benefits.b5.text':
    'Тонна торфяного брикета даёт примерно столько же тепла, сколько {equiv} природного газа. При том же тепле плотный брикет занимает на складе меньше места, чем дрова.',

  'peat.uses.eyebrow': 'Применение',
  'peat.uses.title': 'Где использовать торфяной брикет',
  'peat.uses.subtitle':
    'Везде, где топка рассчитана на дрова или уголь: от частного дома до промышленной котельной.',
  'peat.uses.home.title': 'Дом, дача и баня',
  'peat.uses.home.lead':
    'Хорошее топливо для частных домов и дач, особенно на ночь, когда важно долгое и ровное горение, а не быстрое пламя.',
  'peat.uses.home.i1': 'Дровяные печи и кухонные плиты',
  'peat.uses.home.i2': 'Закрытые каминные топки',
  'peat.uses.home.i3': 'Банные печи и твердотопливные котлы',
  'peat.uses.industry.title': 'Предприятия',
  'peat.uses.industry.lead': 'Распространённое твёрдое топливо там, где есть своя котельная:',
  'peat.uses.industry.i1': 'Птицефабрики',
  'peat.uses.industry.i2': 'Теплицы',
  'peat.uses.industry.i3': 'Кирпичные и цементные заводы',
  'peat.uses.industry.i4': 'Молочные и консервные заводы',
  'peat.uses.industry.i5': 'Бассейны и аквацентры',
  'peat.uses.industry.i6': 'Промышленные и районные котельные',
  'peat.uses.industry.i7': 'Тепловые электростанции',
  'peat.limit.i1':
    'автоматических пеллетных горелок и пеллетных каминов: им нужны пеллеты 6 или 8 мм',

  'peat.specs.title': 'Характеристики торфяного брикета',
  'peat.specs.subtitle':
    'Типичные значения для торфяного брикета. Данные конкретной партии запросите вместе с ценой.',
  'peat.specs.note':
    'Теплотворность и влажность — справочные значения для торфяного брикета из эстонской методики расчёта энергоэффективности зданий. Время горения зависит от печи и тяги.',

  'peat.ash.eyebrow': 'После топки',
  'peat.ash.title': 'Что делать с золой?',
  'peat.ash.lead':
    'Торфяной брикет оставляет больше золы, чем древесный, и это стоит учитывать. Остывшая зола богата кальцием и сильнощелочная: в саду она работает прежде всего как известь, а в меру — и как удобрение.',
  'peat.ash.s1.title': 'Дайте золе безопасно остыть',
  'peat.ash.s1.text':
    'Соберите золу в металлическое ведро с крышкой и вынесите на улицу, на негорючую поверхность, подальше от стен и поленницы. Зола может тлеть ещё несколько дней: пока она не остыла полностью, не пересыпайте её в пластик, в мусорный мешок или к бумаге.',
  'peat.ash.s2.title': 'Используйте в саду',
  'peat.ash.s2.text':
    'Рассыпьте остывшую золу тонким слоем на кислую почву: на газон, под плодовые деревья, на капустную грядку и клумбы. Или добавляйте тонкими слоями в компост. Лучшее время — весна. До этого держите золу сухой: дождь вымывает питательные вещества. Зола едкая, поэтому работайте в перчатках и не рассыпайте её на ветру.',
  'peat.ash.s3.title': 'Куда не сыпать',
  'peat.ash.s3.text':
    'Под растения, которые любят кислую почву (черника, клюква, рододендроны, вереск), на картофельную грядку перед посадкой (зола способствует парше) и на почву с pH 7 и выше. Не смешивайте золу со свежим навозом и азотными удобрениями. Не используйте её вовсе, если в топке горели уголь, крашеное дерево, пластик или глянцевая бумага.',
  'peat.ash.s4.title': 'Если зола осталась',
  'peat.ash.s4.text':
    'Зимой холодной золой можно посыпать скользкую дорожку. Остальное сдайте по правилам обращения с отходами вашего самоуправления.',
  'peat.ash.table.title': 'Состав золы',
  'peat.ash.table.lead':
    'Лабораторный анализ производителя: зола после сжигания торфяного брикета. Выделяются кальций ({calcium}) и высокий pH ({ph}); калия и азота мало.',
  'peat.ash.table.note': 'Это данные производителя, от партии к партии они могут отличаться.',
  'peat.ash.row.ash': 'Зольность',
  'peat.ash.row.organic': 'Органическое вещество',
  'peat.ash.row.carbon': 'Общий углерод (C)',
  'peat.ash.row.nitrogen': 'Общий азот (N)',
  'peat.ash.row.phosphorus': 'Общий фосфор (P₂O₅)',
  'peat.ash.row.potassium': 'Общий калий (K₂O)',
  'peat.ash.row.calcium': 'Кальций (Ca)',
  'peat.ash.row.magnesium': 'Магний (Mg)',
  'peat.ash.row.copper': 'Медь (Cu)',
  'peat.ash.row.zinc': 'Цинк (Zn)',
  'peat.ash.row.cobalt': 'Кобальт (Co)',
  'peat.ash.row.nickel': 'Никель (Ni)',
  'peat.ash.row.manganese': 'Марганец (Mn)',
  'peat.ash.row.ph': 'pH',

  'peat.faq.eyebrow': 'Вопросы и ответы',
  'peat.faq.title': 'Торфяной брикет: частые вопросы',
  'peat.faq.q1': 'Где купить торфяной брикет в Таллинне и сколько стоит 1 поддон?',
  'peat.faq.a1':
    'У KR-Wood OÜ: склад в Лоо ({street}), в 3 минутах от границы Таллинна и Ласнамяэ. Поддон {peatPalletKg} кг ({packs}) стоит {peatPalletPrice}. {vatNote} Его можно забрать самому ({hours}) или заказать с доставкой по Таллинну, Харьюмаа и всей Эстонии.',
  'peat.faq.q2': 'Сколько часов горит и тлеет торфяной брикет?',
  'peat.faq.a2':
    'Если прикрыть подачу воздуха, полная топка тлеет {burn} — удобно заложить на ночь. Теплотворность — {calorific}. Точное время зависит от печи, тяги и количества брикета.',
  'peat.faq.q3': 'Подходит ли торфяной брикет для пеллетного котла?',
  'peat.faq.a3':
    'Нет. Автоматическая горелка подаёт топливо шнеком и рассчитана на гранулы. Торфяной брикет закладывают вручную: в печь, плиту, закрытую каминную топку или твердотопливный котёл. Для автоматических котлов берите пеллеты 6 или 8 мм.',
  'peat.faq.q4': 'Можно ли купить торфяной брикет оптом полной фурой?',
  'peat.faq.a4':
    'Да, от {min} тонн: доставляем по Эстонии и странам Балтии. Цену на полную фуру называем по запросу.',
  'peat.faq.q5': 'Торфяной брикет, древесный брикет или дрова: что выбрать?',
  'peat.faq.a5':
    'Торфяной брикет тлеет дольше и ровнее, поэтому его закладывают на ночь. Древесный брикет чуть калорийнее ({woodCalorific} против {calorific}), горит быстрее и жарче, и золы от него меньше. Дрова при том же тепле занимают больше места. Остывшую золу торфяного брикета можно в меру использовать в саду: она раскисляет почву.',
  'peat.faq.q6': '',
  'peat.faq.a6': '',
  'peat.faq.q7': '',
  'peat.faq.a7': '',

  'peat.faq.q8': '',
  'peat.faq.a8': '',

  'specs.peat.desc':
    'Для печей и твердотопливных котлов: высушенный и спрессованный под высоким давлением торф горит долго и ровно, всю ночь.',
  'specs.peat.badge': 'Долгое тепло',
  'contact.quote.prefill': 'Прошу прислать цену: {product}.',
  'calc.eyebrow': 'Калькулятор заказа',
  'calc.title': 'Рассчитайте свой заказ',
  'calc.subtitle':
    'Выберите топливо, фасовку и количество — сразу увидите общий вес, число упаковок и примерное количество тепла.',
  'calc.fuel': 'Топливо',
  'calc.quantity': 'Количество (поддоны / Big Bag)',
  'calc.less': 'Меньше',
  'calc.more': 'Больше',
  'calc.result.title': 'Ваш заказ',
  'calc.result.weight': 'Общий вес',
  'calc.result.packs': 'Упаковок',
  'calc.result.energy': 'Тепловая энергия',
  'calc.result.energyNote': 'Примерно, по теплотворности',
  'calc.truck': 'Полная фура (24 т)',
  'calc.unit.bags': '{n} мешков',
  'calc.unit.bigbags': '{n} Big Bag',
  'calc.unit.packs': '{n} уп.',
  'calc.cta': 'Запросить цену на это количество',
  'calc.summary': '{quantity} {format}: всего {weight} кг ({packs}).',
  'calc.noscript': 'Калькулятору нужен JavaScript. Напишите нам — посчитаем.',
};

/* -------------------------------------------------------------------------- */
/* English — /en/                                                             */
/* -------------------------------------------------------------------------- */

const en: Dictionary = {
  'meta.title': 'Premium Wood Pellets ENplus A1 | KR Wood Estonia',
  'meta.description':
    'ENplus A1 wood pellets, 6 and 8 mm, lignin pellets and peat briquettes from 1 pallet. Warehouse in Loo by Tallinn, delivery across Estonia, export by the truck.',
  'meta.ogAlt': 'KR Wood premium wood pellets',

  'a11y.skipToContent': 'Skip to main content',
  'a11y.openMenu': 'Open menu',
  'a11y.closeMenu': 'Close menu',
  'a11y.chooseLanguage': 'Choose language',
  'a11y.backToTop': 'Back to top',
  'a11y.homepage': 'KR Wood — homepage',

  // --- Shared labels and units ---------------------------------------------
  'breadcrumb.home': 'Home',
  'answer.title': 'In short',
  'unit.mm': 'mm',
  'unit.kg': 'kg',
  'unit.t': 't',
  'unit.kwh': 'kWh',
  'unit.mgkg': 'mg/kg',

  'nav.features': 'Benefits',
  'nav.specs': 'Products',
  'nav.packaging': 'Packaging',
  'nav.contact': 'Contact',
  'nav.cta': 'Get a quote',

  'hero.badge': 'ENplus® A1 certified',
  'hero.title': 'Premium Wood Pellets',
  'hero.titleAccent': 'For Your Home',
  'hero.subtitle':
    '100% natural softwood with no glues or chemical additives. We sell retail from 1 pallet and wholesale by the full truck from {min} tonnes: collect in Loo, at the Tallinn city limits, or get delivery anywhere in Estonia and beyond.',
  'hero.ctaPrimary': 'Order now',
  'hero.ctaSecondary': 'View products',
  'hero.ctaB2b': 'Wholesale for businesses',
  'hero.trustCertified': 'certified',
  'hero.stat1Value': '4.9+',
  'hero.stat1Unit': 'kWh/kg',
  'hero.stat1Label': 'Heat output',
  'hero.stat2Value': '< 0.5',
  'hero.stat2Unit': '%',
  'hero.stat2Label': 'Ash content',
  'hero.stat3Value': '< 8',
  'hero.stat3Unit': '%',
  'hero.stat3Label': 'Moisture content',

  'features.eyebrow': 'Why KR Wood',
  'features.title': 'Clean heat you can rely on',
  'features.subtitle':
    'Our pellets are pressed from fresh softwood sawdust with no binding agents. Every batch passes quality control so your boiler runs faultlessly through the whole heating season.',
  'features.heat.title': 'High heat output',
  'features.heat.text':
    'Over 4.9 kWh/kg means more warmth from every bag and noticeably lower fuel consumption across the season.',
  'features.ash.title': 'Low ash content',
  'features.ash.text':
    'Under 0.5% ash keeps your boiler and chimney clean, reducing maintenance and ash removal to a minimum.',
  'features.eco.title': '100% eco-friendly',
  'features.eco.text':
    'Pure wood only — no glues, dyes or chemical additives. A CO₂-neutral and fully renewable fuel.',
  'features.quality.title': 'ENplus® A1 quality',
  'features.quality.text':
    'Every batch meets the strict European standard: consistent diameter, high density and minimal fines content.',

  'specs.eyebrow': 'Products',
  'specs.title': 'Pellets and technical specifications',
  'specs.subtitle':
    'ENplus A1 wood pellets in two diameters, 6 mm and 8 mm, plus 8 mm lignin pellets for industrial use. Choose the product that suits your boiler and your application.',
  'specs.d6.title': '6 mm pellets',
  'specs.d6.desc': 'The universal choice for domestic boilers, pellet stoves and smaller systems.',
  'specs.d6.badge': 'Most popular',
  'nav.pellet6': '6 mm pellets',
  'nav.pellet8': '8 mm pellets',
  'category.woodPellets': 'Wood pellets',
  'specs.more': 'See details',
  'pellet6.meta.title': '6 mm Wood Pellets ENplus A1 — Delivery in Estonia | KR Wood',
  'pellet6.meta.description':
    '6 mm ENplus A1 wood pellets for home boilers and pellet stoves: {price} per tonne from 1 pallet, ash {ash}. Delivery in Tallinn and Estonia or collect in Loo.',
  'pellet6.hero.title': '6 mm pellets',
  'pellet6.hero.titleAccent': 'For home boilers and pellet stoves',
  'pellet6.answer.text':
    'KR-Wood OÜ sells certified ENplus® A1 wood pellets, 6 mm, at {price} per tonne including {vat}% VAT: in {bagKg} kg bags on a pallet ({bags}, {palletKg} kg) or in a {bigBagKg} kg Big Bag. The calorific value is {calorific} and the ash content {ash}. Collect from our warehouse in Loo ({street}, at the Tallinn city limits) or order delivery in Tallinn, Harju County and across Estonia; full trucks of {min} tonnes go to the Baltics and the rest of Europe.',
  'pellet6.overview.eyebrow': 'The product',
  'pellet6.overview.title': '6 mm pellets in ENplus A1 quality',
  'pellet6.overview.p1':
    'Our 6 mm pellets are pressed from fresh softwood sawdust (pine, spruce) with no glues, binding agents or chemical additives. They meet the ENplus A1 class — the highest level of the European wood pellet quality certificate.',
  'pellet6.overview.p2':
    'The 6 mm diameter is the universal choice for domestic boilers, pellet stoves and smaller systems. If in doubt, check which diameter your boiler manufacturer recommends.',
  'pellet6.benefits.title': 'Why choose 6 mm pellets',
  'pellet6.specs.title': '6 mm pellet specifications',
  'pellet6.specs.subtitle': 'ENplus A1 class figures, packaging and the price per tonne.',
  'pellet6.fit.title': 'Where to use 6 mm pellets',
  'pellet6.fit.i1': 'Domestic pellet boilers',
  'pellet6.fit.i2': 'Pellet stoves',
  'pellet6.fit.i3': 'Automatic pellet burners',
  'pellet6.fit.i4': 'Heating systems in private houses',
  'pellet6.limit.i1': 'Boilers whose manufacturer specifies 8 mm pellets',
  'pellet6.compare.title': '6 mm or 8 mm pellets?',
  'pellet6.compare.lead':
    'Both are the same ENplus A1 quality — the same calorific value, ash and moisture content. The difference is the diameter and what it is used for.',
  'pellet6.compare.use': 'Suited to',
  'pellet6.compare.price': 'Price per tonne',
  'pellet6.compare.grade': 'Quality class',
  'pellet6.compare.link': 'See 8 mm pellets',
  'pellet6.faq.eyebrow': 'FAQ',
  'pellet6.faq.title': '6 mm pellets: frequently asked questions',
  'pellet6.faq.q1': 'Which boilers and stoves are 6 mm pellets for?',
  'pellet6.faq.a1':
    'The 6 mm diameter is the universal choice for domestic boilers, pellet stoves and smaller systems. The right diameter is set by your appliance manufacturer, so check the manual for the pellet it recommends before you buy.',
  'pellet6.faq.q2': 'How much do 6 mm pellets cost?',
  'pellet6.faq.a2':
    '6 mm ENplus A1 pellets cost {price} {perTon}, the retail price from 1 pallet or Big Bag. {vatNote} A pallet of {bagKg} kg bags ({palletKg} kg) costs {palletPrice}, a {bigBagKg} kg Big Bag {bigBagPrice}. From {min} tonnes (a full truck) we quote a wholesale price.',
  'pellet6.faq.q3': 'What is the difference between 6 mm and 8 mm pellets?',
  'pellet6.faq.a3':
    'The quality is the same: ENplus A1, a calorific value of {calorific}, ash content of {ash} and moisture content of {moisture}. The difference is the diameter: 6 mm suits domestic boilers, pellet stoves and smaller systems; 8 mm suits larger boiler houses, industrial burners and high-volume consumption.',
  'pellet6.faq.q4': 'What packaging do 6 mm pellets come in?',
  'pellet6.faq.a4':
    '15 kg bags on pallets (65 bags, 975 kg per pallet, shrink-wrapped and weatherproof) or a 1000 kg Big Bag with lifting loops and a bottom discharge spout. The bags suit private households; the Big Bag is the most economical way to store larger volumes.',
  'pellet6.faq.q5': 'Where do you deliver 6 mm pellets?',
  'pellet6.faq.a5':
    'We deliver with unloading in Tallinn (Lasnamäe included), Maardu, Viimsi, the Rae and Jõelähtme municipalities, all of Harju County and the rest of Estonia, from 1 pallet. You can also collect from our warehouse in Loo ({street}), 3 minutes from the Tallinn city limits. Full trucks (24 t) and containers go to the Baltics and any other country.',
  'pellet6.faq.q6': 'Do the pellets contain additives?',
  'pellet6.faq.a6':
    'No. The pellets are pressed from fresh softwood sawdust (pine, spruce) with no glues, binding agents or chemical additives — a 100% natural, renewable fuel.',

  // --- 8 mm pellets page (shares the 6 mm page’s component) -----------------
  'pellet8.meta.title': '8 mm Wood Pellets ENplus A1 for Boiler Houses | KR Wood',
  'pellet8.meta.description':
    'ENplus A1 wood pellets, 8 mm, for high-output boilers and boiler houses: {price} per tonne incl. VAT, in {bagKg} kg bags or Big Bags. Warehouse in Loo, by Tallinn.',
  'pellet8.hero.title': '8 mm pellets',
  'pellet8.hero.titleAccent': 'For high-output boilers and boiler houses',
  'pellet8.answer.text':
    'KR-Wood OÜ supplies 8 mm ENplus® A1 wood pellets in Tallinn and across Estonia at {price} per tonne including {vat}% VAT, in {bagKg} kg bags ({palletKg} kg per pallet) or a {bigBagKg} kg Big Bag. Pressed from 100% softwood, they give {calorific} with {ash} ash. We sell from 1 pallet at our warehouse in Loo ({street}) and deliver with unloading; full trucks of {min} tonnes go to the Baltics and the rest of Europe.',
  'pellet8.overview.title': '8 mm pellets in ENplus A1 quality',
  'pellet8.overview.p1':
    'It is the same wood in a larger size: fresh softwood sawdust (pine, spruce) pressed with no glues, binding agents or chemical additives. The class is ENplus A1, the highest level of the European wood pellet quality certificate.',
  'pellet8.overview.p2':
    'The thicker pellet is for equipment whose auger and burner are built around it: high-output boilers, modular boiler houses and industrial burners. Check the burner’s data sheet before you buy; it states the permitted diameter.',
  'pellet8.benefits.title': 'Why boiler houses choose 8 mm',
  'pellet8.benefits.b1.title': 'The same heat as 6 mm',
  'pellet8.benefits.b1.text':
    'A calorific value of {calorific}. The diameter does not change it, so there is no fuel use to recalculate.',
  'pellet8.benefits.b2.title': 'Fewer stops for cleaning',
  'pellet8.benefits.b2.text':
    'Ash content of {ash}: the burner and heat exchanger stay clean for longer and there is little ash to take away.',
  'pellet8.benefits.b3.title': 'Easy to load in volume',
  'pellet8.benefits.b3.text':
    'A {bigBagKg} kg Big Bag travels by its lifting loops on a forklift and empties through the bottom spout straight into the hopper.',
  'pellet8.benefits.b4.title': 'An even feed',
  'pellet8.benefits.b4.text':
    'ENplus A1 means an even diameter, high density and few fines, so the auger feeds the fuel smoothly.',
  'pellet8.specs.title': '8 mm pellet specifications',
  'pellet8.fit.title': 'Where to use 8 mm pellets',
  'pellet8.fit.i1': 'High-output domestic and commercial pellet boilers',
  'pellet8.fit.i2': 'Modular boiler houses',
  'pellet8.fit.i3': 'Industrial boiler houses with burners built for 8 mm',
  'pellet8.limit.i1': 'Pellet stoves and burners built for 6 mm',
  'pellet8.compare.title': '8 mm or 6 mm pellets?',
  'pellet8.compare.lead':
    'Calorific value, ash and moisture are the same. The equipment decides: the size of the auger and the diameter the burner’s data sheet permits.',
  'pellet8.compare.link': 'See 6 mm pellets',
  'pellet8.faq.title': '8 mm pellets: frequently asked questions',
  'pellet8.faq.q1': 'How do 8 mm pellets differ from 6 mm?',
  'pellet8.faq.a1':
    'Only in diameter. Both are ENplus A1: calorific value {calorific}, ash content {ash}, moisture content {moisture}. The 8 mm size is for high-output boilers and boiler houses, the 6 mm size for home boilers and pellet stoves.',
  'pellet8.faq.q2': 'How much do 8 mm pellets cost and how are they packed?',
  'pellet8.faq.a2':
    '8 mm pellets cost {price} {perTon}, the retail price from 1 pallet or Big Bag. {vatNote} A pallet of {bagKg} kg bags ({bags}, {palletKg} kg) costs {palletPrice}, a {bigBagKg} kg Big Bag {bigBagPrice}.',
  'pellet8.faq.q3': 'How do I get 8 mm pellets: delivery or collection?',
  'pellet8.faq.a3':
    'Either way. Collect from our warehouse in Loo ({street}), a 3-minute drive from the Tallinn city limits and Lasnamäe, {hours}. We also deliver in Tallinn, Harju County and across Estonia and unload. To other countries we ship full trucks of {min} tonnes.',
  'pellet8.faq.q4': 'Do you sell 8 mm pellets wholesale?',
  'pellet8.faq.a4':
    'Yes, by the full truck from {min} tonnes: to Estonia, the Baltics and the rest of the EU, with a quality certificate for every batch. The wholesale price is on request.',
  'pellet8.faq.q5': 'How do I know whether my boiler needs 8 mm?',
  'pellet8.faq.a5':
    'Look in the data sheet of the boiler or burner: the manufacturer states the permitted diameter there. If it says 6 mm, 8 mm pellets will not do, as the auger may jam. If you have no data sheet, ask the boiler’s manufacturer or seller.',
  'specs.d8.title': '8 mm pellets',
  'specs.d8.desc': 'Suited to larger boiler houses, industrial burners and high-volume consumption.',
  'specs.d8.badge': 'Industrial',
  'specs.lignin.title': 'Lignin pellets 8 mm',
  'specs.lignin.desc':
    'Lignin is the natural polymer that gives wood its strength — and one of the most energy-dense fractions of biomass. Pressed into 8 mm pellets and supplied in 1000 kg big bags, it burns hotter than conventional wood pellets and is used across a wide range of industries.',
  'specs.lignin.badge': 'Energy-dense fuel and feedstock',
  'specs.table.param': 'Parameter',
  'specs.table.value': 'Value',
  'specs.tabs.label': 'Choose by use',
  'specs.tabs.all': 'All products',
  'specs.tabs.home': 'For home',
  'specs.tabs.boiler': 'Boiler houses',
  'specs.tabs.industrial': 'Industrial lignin',
  'specs.row.diameter': 'Diameter',
  'specs.row.length': 'Length',
  'specs.row.calorific': 'Calorific value',
  'specs.row.ash': 'Ash content',
  'specs.row.moisture': 'Moisture content',
  'specs.row.density': 'Bulk density',
  'specs.row.fines': 'Fines',
  'specs.row.material': 'Raw material',
  'specs.value.material': 'Softwood (pine, spruce)',
  'specs.value.length': '10–40 mm',
  'specs.value.calorific': '≥ 4.9 kWh/kg',
  'specs.value.ash': '≤ 0.5 %',
  'specs.value.moisture': '≤ 8 %',
  'specs.value.density': '≥ 650 kg/m³',
  'specs.value.fines': '≤ 1 %',
  'specs.row.retailPrice': 'Retail price',
  'specs.row.wholesalePrice': 'Wholesale price',
  'specs.value.retail': '{price} {perTon}, incl. {vat}% VAT',
  'specs.value.wholesale': 'On request, from {min} tonnes (a full truck)',

  'price.label': 'Price',
  'price.perTon': 'per tonne',
  'price.vatIncluded': 'Includes {vat}% Estonian VAT',
  'price.netLabel': 'excl. VAT',
  'price.wholesaleNote': 'Wholesale from {min} tonnes: price on request',
  'price.retail.palletOrBigbag': 'Retail price from 1 pallet or Big Bag',
  'price.retail.bigbag': 'Retail price from 1 Big Bag',
  'price.retail.pallet': 'Retail price from 1 pallet',

  'packaging.eyebrow': 'Packaging',
  'packaging.title': 'Packaging and delivery',
  'packaging.subtitle':
    'Choose the format that matches your storage. All pallets are shrink-wrapped and weatherproof.',
  'packaging.bags.title': '15 kg bags on pallets',
  'packaging.bags.desc':
    '65 bags per pallet, 975 kg in total. Easy to handle and store — ideal for private households.',
  'packaging.bags.spec1': '65 bags × 15 kg',
  'packaging.bags.spec2': '975 kg per pallet',
  'packaging.bags.spec3': 'Shrink-wrap protection',
  'packaging.bigbag.title': 'Big Bag 1000 kg',
  'packaging.bigbag.desc':
    'Bulk bag with lifting loops and a bottom discharge spout. The most economical way to store larger volumes.',
  'packaging.bigbag.spec1': '1000 kg bulk bag',
  'packaging.bigbag.spec2': 'Lifting loops',
  'packaging.bigbag.spec3': 'Bottom discharge spout',
  'packaging.delivery.title': 'Delivery and export',
  'packaging.delivery.desc':
    'Delivery with unloading in Tallinn (Lasnamäe included), Harju County and across Estonia, from 1 pallet. Or collect from our warehouse in Loo, 3 minutes from the Tallinn city limits. Full trucks and containers go to the Baltics and any other country.',
  'packaging.delivery.spec1': 'Tallinn, Harju County and all of Estonia',
  'packaging.delivery.spec2': 'Export worldwide',
  'packaging.delivery.spec3': 'Full truckloads, 24 t',
  'packaging.cta': 'Request a price quote',

  // --- Where a product fits, fuel comparison, pickup and delivery -----------
  'fit.yes': 'Suitable for',
  'fit.no': 'Not suitable for',
  'fit.limit.woodStoves':
    'Wood stoves and fireplaces without a pellet burner: peat briquettes suit those',
  'compare.eyebrow': 'Comparison',
  'compare.title': 'Compare the four fuels',
  'compare.lead':
    'Pellets, lignin and peat briquettes in one table: price, packaging, heat and the right equipment. Prices are retail, from 1 pallet or Big Bag.',
  'compare.col.fuel': 'Fuel',
  'compare.col.price': 'Price (incl. {vat}% VAT)',
  'compare.col.use': 'Suitable equipment',
  'compare.peatAsh': 'Higher than pellets',
  'compare.use.pellet6': 'Domestic pellet boilers, pellet stoves, automatic burners',
  'compare.use.pellet8': 'High-output pellet boilers, modular and industrial boiler houses',
  'compare.use.lignin': 'Industrial solid-fuel and pellet boilers, CHP plants',
  'compare.use.peat': 'Wood stoves and cookers, closed fireplace inserts, solid-fuel boilers',
  'local.eyebrow': 'Warehouse and delivery',
  'local.title': 'Collect at the Tallinn city limits (Loo) or get delivery across Harju County',
  'local.pickup.title': 'Collect it yourself',
  'local.pickup.text':
    '{street}, Loo: a 3-minute drive from the Tallinn city limits and the Lasnamäe district. From 1 pallet or Big Bag, {hours}.',
  'local.delivery.title': 'Delivery with unloading',
  'local.delivery.text':
    'We deliver in Tallinn, Maardu, Viimsi, the Rae and Jõelähtme municipalities, all of Harju County and the rest of Estonia, and unload with a tail lift and pallet jack or from a crane truck.',
  'local.wholesale.title': 'Wholesale by the truck',
  'local.wholesale.text':
    'From {min} tonnes to Estonia, the Baltics and the rest of the EU, with a quality certificate for every batch. Wholesale price on request.',

  'faq.eyebrow': 'FAQ',
  'faq.title': 'Frequently asked questions about wood pellets',
  'faq.search': 'Search the questions',
  'faq.noResults': 'Nothing found. Try another word or ask us directly.',
  'faq.topic.all': 'All',
  'faq.topic.products': 'Products & specs',
  'faq.topic.price': 'Price & packaging',
  'faq.topic.storage': 'Storage',
  'faq.topic.delivery': 'Delivery',
  'faq.q1': 'Should I choose 6 mm or 8 mm pellets?',
  'faq.a1':
    'Both are the same ENplus A1 quality: a calorific value of {calorific}, ash content of {ash} and moisture content of {moisture}. The difference is the diameter. 6 mm pellets are the universal choice for domestic boilers, pellet stoves and smaller systems; 8 mm pellets suit larger boiler houses, industrial burners and high-volume consumption. If in doubt, check which diameter your boiler manufacturer recommends.',
  'faq.q2': 'What does ENplus A1 mean?',
  'faq.a2':
    'ENplus is the European quality certification for wood pellets, and A1 is its highest quality class. It means a consistent diameter, high density, low ash and minimal fines — pellets that burn cleanly and keep the boiler and chimney clean.',
  'faq.q3': 'How much do wood pellets cost?',
  'faq.a3':
    'ENplus A1 wood pellets cost {price6} {perTon} in 6 mm and {price8} {perTon} in 8 mm, the retail price from 1 pallet or Big Bag. {vatNote} From {min} tonnes (a full truck) we quote a wholesale price. For an exact quote, tell us the quantity, the packaging and the delivery address.',
  'faq.q4': 'Should I buy 15 kg bags or a Big Bag?',
  'faq.a4':
    '15 kg bags come on pallets: 65 bags, 975 kg per pallet, shrink-wrapped and weatherproof. They are easy to handle and store, which makes them ideal for private households. The 1000 kg Big Bag has lifting loops and a bottom discharge spout, and is the most economical way to store larger volumes.',
  'faq.q5': 'How should wood pellets be stored?',
  'faq.a5':
    'Keep pellets dry: moisture damages pellets and lowers their calorific value. Our pallets are shrink-wrapped and weatherproof, but opened bags and Big Bags are best kept indoors or under a roof.',
  'faq.q6': 'Where do you deliver wood pellets?',
  'faq.a6':
    'We deliver with unloading in Tallinn (Lasnamäe included), all of Harju County and the rest of Estonia, from 1 pallet. You can also collect from our warehouse in Loo ({street}), 3 minutes from the Tallinn city limits. Full trucks (24 t) and containers go to the Baltics and any other country.',
  'faq.q7': 'Do the pellets contain additives?',
  'faq.a7':
    'No. The pellets are pressed from fresh softwood sawdust (pine, spruce) with no glues, binding agents or chemical additives — a 100% natural, renewable fuel.',

  'contact.eyebrow': 'Contact',
  'contact.title': 'Request a personal quote',
  'contact.subtitle':
    'Tell us the quantity and delivery address you need, and we will come back to you with a price quote within one business day.',
  'contact.form.legend': 'Enquiry form',
  'contact.form.name': 'Name',
  'contact.form.namePlaceholder': 'Your name or company name',
  'contact.form.email': 'Email',
  'contact.form.emailPlaceholder': 'you@email.com',
  'contact.form.phone': 'Phone',
  'contact.form.phonePlaceholder': '+372 5123 4567',
  'contact.form.message': 'Message',
  'contact.form.messagePlaceholder': 'Quantity required, packaging (15 kg bags / Big Bag) and delivery address…',
  'contact.form.optional': 'optional',
  'contact.form.submit': 'Send enquiry',
  'contact.form.sending': 'Sending…',
  'contact.form.success': 'Thank you! Your enquiry has been sent. We will get back to you within one business day.',
  'contact.form.error': 'Sending failed. Please try again or call us directly.',
  'contact.form.errorRequired': 'This field is required',
  'contact.form.errorEmail': 'Please enter a valid email address',
  'contact.form.consent': 'I agree to my data being processed in order to answer my enquiry.',
  'contact.form.privacyLink': 'Privacy policy',
  'contact.info.title': 'Contact details',
  'contact.info.phone': 'Phone',
  'contact.info.email': 'Email',
  'contact.info.address': 'Address',
  'contact.info.hours': 'Opening hours',
  'contact.info.hoursValue': 'Mon–Fri 9:00–17:00',
  'contact.info.company': 'Company',
  'contact.info.regCode': 'Registry code',
  'contact.info.vat': 'VAT number',
  'contact.info.country': 'Estonia',
  'contact.whatsapp': 'Chat on WhatsApp',
  'contact.quick.call': 'Call',
  'contact.quick.email': 'Send an email',
  'contact.role.legend': 'Who are you?',
  'contact.role.private': 'Private customer',
  'contact.role.company': 'Company with VAT',
  'contact.warehouse.title': 'Warehouse in Loo, at the Tallinn city limits',
  'contact.warehouse.text':
    'Collect your order yourself, from 1 pallet: the warehouse is a 3-minute drive from the Tallinn city limits and Lasnamäe. We also deliver in Tallinn and all of Harju County.',
  'contact.warehouse.map': 'Open on the map',
  'bar.call': 'Call',
  'contact.whatsappMessage':
    'Hello! I would like to request a quote for wood pellets.',

  // --- Order card and order form -------------------------------------------
  'order.stock': 'In stock in Loo',
  'order.quick': 'Place an order',
  'order.whatsappMessage': 'Hello! I would like to order: {product}.',
  'order.eyebrow': 'Order',
  'order.title': 'Work out the price and order',
  'order.subtitle':
    'Choose the product and the quantity to see the price at once. We confirm the order and delivery within one business day.',
  'order.product': 'Product',
  'order.quantity': 'Quantity',
  'order.format.bags': 'Pallet, {palletKg} kg ({bags} × {bagKg} kg)',
  'order.format.bigbag': 'Big Bag, {bigBagKg} kg',
  'order.format.pallet': 'Pallet, {peatPalletKg} kg ({packs})',
  'order.format.tons': 'By the tonne',
  'order.method': 'Delivery or collection',
  'order.pickup': 'I will collect: {street}, Loo',
  'order.delivery': 'Delivery to my address',
  'order.address': 'Delivery address',
  'order.addressPlaceholder': 'Street, house number, town',
  'order.contactHint': 'Phone or email: one is enough.',
  'order.total': 'Price of the goods',
  'order.deliveryNote': 'We will quote delivery in our reply.',
  'order.wholesaleTotal': 'Wholesale price on request',
  'order.submit': 'Send order',

  'footer.tagline':
    'Premium wood pellets from Estonia. ENplus A1 quality, dependable delivery and honest pricing.',
  'footer.navTitle': 'Navigation',
  'footer.contactTitle': 'Contact',
  'footer.legalTitle': 'Legal',
  'footer.privacy': 'Privacy policy',
  'footer.rights': 'All rights reserved.',
  'footer.visitsTotal': 'Total visits',
  'footer.visitsToday': 'Today',
  'footer.socialTitle': 'Follow us',
  'footer.registry': 'Company details in the registry',

  'privacy.meta.title': 'Privacy Policy | KR Wood',
  'privacy.meta.description':
    'KR Wood privacy policy — how we collect, use and protect your personal data in accordance with the GDPR.',
  'privacy.title': 'Privacy Policy',
  'privacy.updated': 'Last updated',
  'privacy.intro':
    'KR Wood respects your privacy and processes personal data in accordance with the European Union General Data Protection Regulation (GDPR). This policy explains what data we collect and how we use it.',
  'privacy.s1.title': 'What data we collect',
  'privacy.s1.body':
    'When you fill in the contact or order form, we collect your name, email address, phone number, the content of your message and the order details, including the delivery address. You provide this information voluntarily.',
  'privacy.s2.title': 'How we use your data',
  'privacy.s2.body':
    'We use your data solely to respond to your enquiry, prepare a price quote and fulfil any resulting order. We do not use your data for marketing without your separate consent.',
  'privacy.s3.title': 'Sharing your data',
  'privacy.s3.body':
    'We do not sell or rent your personal data to third parties. Data may only be shared with delivery partners in order to fulfil an order, or with authorities where required by law.',
  'privacy.s4.title': 'Data retention',
  'privacy.s4.body':
    'We retain enquiry data for up to 24 months from the last contact, after which it is deleted. Accounting records are retained for the period prescribed by law.',
  'privacy.s5.title': 'Cookies',
  'privacy.s5.body':
    'This website is static and uses no tracking cookies or third-party analytics. Fonts are served from our own server, so none of your data is transmitted to external services. The visit counter in the footer runs on our own server and stores only aggregate totals; it uses your browser’s session storage to avoid counting the same visit twice and stores no personal data.',
  'privacy.s5.titleAnalytics': 'Cookies and analytics',
  'privacy.s5.bodyAnalytics':
    'This website uses no tracking cookies. To measure visitor numbers we use Cloudflare Web Analytics, which sets no cookies, builds no visitor profiles and does not follow you across other websites — only aggregate figures such as page views and approximate country-level location are collected. The processor is Cloudflare, Inc. (USA). Fonts are served from our own server. The visit counter in the footer runs on our own server and stores only aggregate totals.',
  'privacy.s6.title': 'Your rights',
  'privacy.s6.body':
    'You have the right to request access to your data, its correction or erasure, as well as restriction of processing and data portability. To exercise these rights, contact us at the email address below.',
  'privacy.s7.title': 'Contact',
  'privacy.s7.body': 'For any privacy-related questions, please write to us at:',
  'privacy.back': 'Back to homepage',

  // --- Lignin pellets landing page ----------------------------------------
  'nav.lignin': 'Lignin pellets',

  'lignin.meta.title': 'Lignin Pellets 8 mm | 1000 kg Big Bags | KR Wood Estonia',
  'lignin.meta.description':
    'Lignin pellets 8 mm in 1000 kg big bags. High-calorific biofuel and industrial raw material for asphalt, concrete, agriculture and chemistry. EU delivery.',
  'lignin.meta.imageAlt':
    'A heap of 8 mm lignin pellets on a dark wooden surface, with a glass sample jar beside it',

  'lignin.hero.badge': '8 mm · Big Bag 1000 kg',
  'lignin.hero.title': 'Lignin Pellets',
  'lignin.hero.titleAccent': 'Energy-dense fuel and industrial raw material',
  'lignin.answer.text':
    'KR-Wood OÜ sells 8 mm lignin pellets, an energy-dense fuel, at {price} per tonne including {vat}% VAT, in industrial {bigBagKg} kg Big Bags. The calorific value is {calorific}, the ash content {ash} and the moisture content {moisture}. We sell from 1 Big Bag at our warehouse in Loo ({street}, at the Tallinn city limits) and wholesale by the {min}-tonne truck.',

  'lignin.overview.eyebrow': 'Product overview',
  'lignin.overview.title': 'What lignin pellets are',
  'lignin.overview.p1':
    'Lignin is the second most abundant organic polymer on Earth after cellulose. It binds plant fibres together and makes wood rigid. Isolated as a by-product of pulp and biorefinery processes, it carries a markedly higher energy content than the cellulose around it — which is precisely what makes it valuable as a fuel.',
  'lignin.overview.p2':
    'You may already be using lignin without realising it. In the production of standard wood pellets, lignin is frequently used as a natural binder in place of starch: heat and pressure soften the wood’s own lignin, which then sets and holds each pellet together, with no synthetic glue required. This product concentrates that same substance into a pellet of its own.',

  'lignin.benefits.title': 'Key benefits',
  'lignin.benefits.b1.title': 'Higher calorific value',
  'lignin.benefits.b1.text':
    'Lignin carries more energy per kilogram than cellulose, so every tonne delivers more heat than conventional wood pellets.',
  'lignin.benefits.b2.title': 'Bulk-ready logistics',
  'lignin.benefits.b2.text':
    '1000 kg big bags with lifting loops move by forklift or telehandler — no manual bag handling and no pallet breakdown.',
  'lignin.benefits.b3.title': 'Dual-purpose material',
  'lignin.benefits.b3.text':
    'The same product serves both as a solid biofuel and as a feedstock for construction, chemical and agricultural processing.',
  'lignin.benefits.b4.title': 'Renewable by-product',
  'lignin.benefits.b4.text':
    'Lignin is recovered from existing industrial streams rather than grown for fuel, so it places no additional pressure on forests.',

  'lignin.audience.title': 'Who it is for',
  'lignin.audience.a1': 'Industrial boiler houses and CHP plants seeking higher energy density per tonne',
  'lignin.audience.a2': 'Asphalt plants and concrete producers using lignin as a modifier or plasticiser',
  'lignin.audience.a3': 'Chemical and biorefinery operations sourcing lignin as a feedstock',
  'lignin.audience.a4': 'Agricultural and feed manufacturers producing sorbents and soil improvers',
  'lignin.limit.i1': 'Household fireplaces and stoves',
  'lignin.limit.i2':
    'Home pellet boilers: an ash content of {ash} needs a burner with mechanical cleaning',

  'lignin.specs.title': 'Technical specifications',
  'lignin.specs.subtitle':
    'Supplied in a single standard format. A full certificate of analysis is available with every delivery.',
  'lignin.row.packaging': 'Packaging',
  'lignin.row.origin': 'Raw material',
  'lignin.value.diameter': '8 mm',
  'lignin.value.length': '10–40 mm',
  'lignin.value.packaging': 'Big Bag 1000 kg',
  'lignin.value.calorific': '≥ 5.0 kWh/kg',
  'lignin.value.moisture': '≤ 10 %',
  'lignin.value.ash': '≤ 3 %',
  'lignin.value.density': '≥ 600 kg/m³',
  'lignin.value.origin': 'Wood-derived lignin',
  'lignin.specs.note':
    'Values are typical for this grade. Exact figures are confirmed per batch on the accompanying certificate of analysis.',

  'lignin.apps.eyebrow': 'Beyond heating',
  'lignin.apps.title': 'Alternative industrial applications of lignin',
  'lignin.apps.subtitle':
    'Lignin is a platform material. Its phenolic structure, binding power and hydrophobic behaviour make it useful well outside the energy sector.',

  'lignin.apps.roads.title': 'Road construction, asphalt and bitumen',
  'lignin.apps.roads.lead':
    'The fastest-growing use for lignin. Added to bitumen and road surfaces, it acts as a partial bio-based replacement for petroleum binder and as an antioxidant.',
  'lignin.apps.roads.i1': 'Increases the durability and service life of road surfaces',
  'lignin.apps.roads.i2': 'Protects against cracking and slows age-hardening of bitumen',
  'lignin.apps.roads.i3': 'Improves resistance to temperature fluctuation and thermal stress',

  'lignin.apps.concrete.title': 'Concrete and building materials',
  'lignin.apps.concrete.i1': 'Lignosulfonates act as plasticisers, increasing concrete strength',
  'lignin.apps.concrete.i2': 'Reduces the water demand of the mix while preserving workability',
  'lignin.apps.concrete.i3': 'Used as a binder in board and composite production',

  'lignin.apps.agri.title': 'Agriculture and animal husbandry',
  'lignin.apps.agri.i1': 'Enterosorbents for livestock — absorb and remove mycotoxins from feed',
  'lignin.apps.agri.i2': 'Fertilisers and soil conditioners — improve structure, aeration and moisture retention',
  'lignin.apps.agri.i3': 'Agrochemistry — dispersant in pesticide formulations',

  'lignin.apps.chem.title': 'Chemical industry',
  'lignin.apps.chem.i1': 'Production of vanillin',
  'lignin.apps.chem.i2': 'Plastics and resins, replacing toxic phenol',
  'lignin.apps.chem.i3': 'Carbon fibre precursor',
  'lignin.apps.chem.i4': 'Activated carbon',

  'lignin.apps.oil.title': 'Oil production and metallurgy',
  'lignin.apps.oil.i1': 'Additive in drilling fluids',
  'lignin.apps.oil.i2': 'Binder material in foundry moulding sands',

  'lignin.apps.eco.title': 'Ecology and spill response',
  'lignin.apps.eco.i1':
    'Oil spill cleanup — lignin acts as a hydrophobic sorbent, binding hydrocarbons on water and in soil',

  'lignin.faq.eyebrow': 'FAQ',
  'lignin.faq.title': 'Frequently asked questions about lignin pellets',
  'lignin.faq.q1': 'What are lignin pellets?',
  'lignin.faq.a1':
    'Lignin pellets are 8 mm pellets pressed from lignin — the natural polymer that binds wood fibres together and makes wood rigid. Lignin is recovered as a by-product of pulp and biorefinery processes, and it carries more energy per kilogram than the cellulose around it.',
  'lignin.faq.q2': 'How do lignin pellets differ from standard wood pellets?',
  'lignin.faq.a2':
    'Lignin pellets have a calorific value of {calorific}, against {pelletCalorific} for ENplus A1 wood pellets, so every tonne delivers more heat. Their ash content is higher, however: {ash} for lignin pellets, {pelletAsh} for wood pellets. Lignin pellets are supplied in 1000 kg big bags only, and are used as an industrial raw material as well as a fuel.',
  'lignin.faq.q3': 'Who are lignin pellets for?',
  'lignin.faq.a3':
    'Mainly industrial boiler houses and CHP plants looking for more energy per tonne. As a raw material, lignin is also used by asphalt and concrete producers, chemical and biorefinery operations, and agricultural and feed manufacturers.',
  'lignin.faq.q4': 'What is lignin used for besides heating?',
  'lignin.faq.a4':
    'Added to bitumen and asphalt, lignin extends the service life of road surfaces and slows the age-hardening of bitumen. Lignosulfonates act as plasticisers in concrete. Lignin is also made into enterosorbents for livestock, soil improvers, vanillin, resins, carbon fibre and activated carbon, and it is used in drilling fluids, foundry moulding sands and oil spill cleanup.',
  'lignin.faq.q5': 'How are lignin pellets delivered?',
  'lignin.faq.a5':
    'Lignin pellets are supplied in 1000 kg big bags with lifting loops, which move by forklift or telehandler. From 1 Big Bag you can collect from our warehouse in Loo, at the Tallinn city limits, or order delivery in Tallinn, Harju County and across Estonia. Full trucks from {min} tonnes go to the Baltics and the rest of Europe.',
  'lignin.faq.q6': 'How much do lignin pellets cost?',
  'lignin.faq.a6':
    'Lignin pellets cost {price} {perTon}, the retail price from 1 Big Bag. {vatNote} From {min} tonnes (a full truck) we quote a wholesale price. For an exact quote, tell us the quantity and the delivery address.',
  'lignin.faq.q7': 'Does each delivery come with a certificate of analysis?',
  'lignin.faq.a7':
    'Yes. The figures in the specification table are typical for this grade; the exact values for each batch are confirmed on the certificate of analysis that accompanies it.',


  // --- Peat briquettes landing page ----------------------------------------
  'nav.peat': 'Peat briquettes',

  'peat.meta.title': 'Peat Briquettes in Stock — Long, Even Burn | KR Wood',
  'peat.meta.description':
    'Peat briquettes from 1 pallet ({peatPalletKg} kg, {price}): a long, even burn, {calorific}. In stock in Loo by Tallinn, with delivery in Harju County and across Estonia.',

  'peat.hero.title': 'Peat Briquettes',
  'peat.hero.titleAccent': 'Long, steady heat for homes and industry',
  'peat.answer.text':
    'KR-Wood OÜ sells pressed peat briquettes in Tallinn and across Estonia at {price} per tonne including {vat}% VAT, on a {peatPalletKg} kg pallet ({packs}). The calorific value is {calorific}, and with the air turned down the fire smoulders for {burn}. Collect from our warehouse in Loo ({street}, at the Tallinn city limits) or order delivery with unloading in Tallinn, Harju County and across Estonia.',

  'peat.row.form': 'Form',
  'peat.row.burn': 'Burn time',
  'peat.row.availability': 'Availability',
  'peat.row.pallet': 'Pallet',
  'peat.row.equiv': 'Energy in 1 tonne',
  'peat.value.material': 'Milled peat',
  'peat.value.form': 'Pressed briquette, no binders',
  'peat.value.calorific': '≈ 4.2 kWh/kg',
  'peat.value.moisture': '≤ 20 %',
  'peat.value.burn': 'up to ~8 h',
  'peat.value.woodCalorific': '≈ 4.6 kWh/kg',
  'peat.value.packaging': '96 packs, 1000 kg in total',
  'peat.value.palletWeight': '1000 kg',
  'peat.fact.pallet': '96 packs per pallet',
  'peat.value.gas': '9.3 kWh/m³',
  'peat.value.equiv': '450–500 m³',

  'peat.equiv.eyebrow': 'Energy content',
  'peat.equiv.from': '1 tonne of peat briquettes',
  'peat.equiv.to': 'of natural gas',
  'peat.equiv.note':
    'By net calorific value: peat briquettes {calorific} (moisture {moisture}), natural gas {gas}. Drier briquettes come close to the upper figure.',

  'peat.about.eyebrow': 'Product overview',
  'peat.about.title': 'What is a peat briquette and how does it burn?',
  'peat.about.lead':
    'A peat briquette is a solid fuel made from milled peat: the peat is dried to a low moisture content and pressed under high pressure, without glue or any other binder. Once lit, it burns with a short flame at first and then smoulders for hours, giving off steady heat.',
  'peat.about.made.title': 'How it is made',
  'peat.about.made.text':
    'Peat is partly decomposed plant matter that has built up in bogs and fens over thousands of years. For briquettes, the top layer of a drained bog is milled into a fine crumb, dried first in the field and then at the factory, and pressed into briquettes. Under pressure and heat, natural compounds in the peat itself bind the particles together, so the briquette holds without additives. The result is far denser than loose peat or firewood: more energy fits into every bag and every cubic metre of storage.',
  'peat.about.burn.title': 'How it burns',
  'peat.about.burn.text':
    'A lit briquette first gives off its volatile gases and burns with a short, bright flame. Once these have burnt away, a glowing layer of embers forms and burns slowly from the outside in — the long phase that heats the stove or boiler evenly. Because the briquette is dense and uniform, it keeps its shape for a long time as it burns, and the heat output stays steady. With the air supply turned down once the flames settle, a full firebox smoulders for several hours — up to around 8 hours, according to manufacturers, depending on the stove and the draught.',
  'peat.about.use.title': 'How to fire with it',
  'peat.about.use.text':
    'Start the fire with kindling or a few logs and add the briquettes once there is a bed of embers. Lay them loosely so that air can reach them, and partly close the air damper when the flames have settled — less air, longer burn. Peat briquettes suit stoves, cookers, closed fireplace inserts and solid-fuel boilers built for wood or coal; they do not belong in a pellet burner.',

  'peat.benefits.title': 'Advantages of peat briquettes',
  'peat.benefits.b1.title': 'Long burn time',
  'peat.benefits.b1.text':
    'One load smoulders for hours — up to around 8 hours, according to manufacturers — so the stove can be filled in the evening and the house stays warm until morning.',
  'peat.benefits.b2.title': 'No acrid coal smell',
  'peat.benefits.b2.text': 'Unlike coal, peat briquettes burn without a heavy, acrid smoke smell.',
  'peat.benefits.b3.title': 'Low sulphur content',
  'peat.benefits.b3.text':
    'Peat contains far less sulphur than most coal. Less sulphur means fewer corrosive deposits — gentler on the boiler, the stove and the chimney.',
  'peat.benefits.b4.title': 'Ash for the garden',
  'peat.benefits.b4.text':
    'The ash is mineral-rich and alkaline. Once cold, it can be spread thinly on beds and lawns as a fertiliser and soil improver — provided nothing else was burnt with the briquettes.',
  'peat.benefits.b5.title': 'A lot of heat in little space',
  'peat.benefits.b5.text':
    'A tonne of peat briquettes gives about as much heat as {equiv} of natural gas, and for the same heat the dense briquettes take up less storage space than firewood.',

  'peat.uses.eyebrow': 'Applications',
  'peat.uses.title': 'Where to use peat briquettes',
  'peat.uses.subtitle':
    'Wherever the firebox is built for wood or coal — from a family home to an industrial boiler house.',
  'peat.uses.home.title': 'Homes',
  'peat.uses.home.lead':
    'An excellent fuel for houses and summer cottages, especially at night, when a long, even burn matters more than a quick blaze.',
  'peat.uses.home.i1': 'Stoves and cookers',
  'peat.uses.home.i2': 'Closed fireplace inserts',
  'peat.uses.home.i3': 'Solid-fuel boilers',
  'peat.uses.industry.title': 'Industry and large consumers',
  'peat.uses.industry.lead': 'A widely used solid fuel for businesses with a boiler house of their own:',
  'peat.uses.industry.i1': 'Poultry farms',
  'peat.uses.industry.i2': 'Greenhouses',
  'peat.uses.industry.i3': 'Brick and cement works',
  'peat.uses.industry.i4': 'Dairies and canneries',
  'peat.uses.industry.i5': 'Swimming pools and spa complexes',
  'peat.uses.industry.i6': 'Industrial and municipal boiler houses',
  'peat.uses.industry.i7': 'Thermal power plants',
  'peat.limit.i1': 'Automatic pellet burners and pellet stoves: they need 6 or 8 mm pellets',

  'peat.specs.title': 'Specifications',
  'peat.specs.subtitle':
    'Typical values for peat briquettes. Ask for the figures of the current batch together with your quote.',
  'peat.specs.note':
    'Calorific value and moisture are reference values for peat briquettes from the Estonian methodology for calculating the energy performance of buildings. Burn time depends on the stove and the draught.',

  'peat.ash.eyebrow': 'After the fire',
  'peat.ash.title': 'What to do with the ash',
  'peat.ash.lead':
    'Peat briquettes leave more ash than wood briquettes, so it pays to have a plan for it. Once cold, the ash is rich in calcium and strongly alkaline: in the garden it works mainly like lime, and in moderation as a fertiliser.',
  'peat.ash.s1.title': 'Let it cool safely',
  'peat.ash.s1.text':
    'Collect the ash in a metal container with a lid and take it outside onto a non-combustible surface, away from walls and the woodpile. Ash can stay hot for several days — keep it out of plastic bins, bin bags and paper until it is completely cold.',
  'peat.ash.s2.title': 'Use it in the garden',
  'peat.ash.s2.text':
    'Spread the cold ash thinly on acidic soil — lawns, under fruit trees, cabbage and flower beds — or add it to the compost in thin layers. Spring is the best time. Keep the ash dry until you use it: rain washes the nutrients out. It is caustic, so wear gloves and do not spread it in the wind.',
  'peat.ash.s3.title': 'Where not to use it',
  'peat.ash.s3.text':
    'Not around acid-loving plants (blueberries, cranberries, rhododendrons, heather), not on a potato bed before planting — it encourages scab — and not on soil whose pH is already 7 or higher. Do not mix it with fresh manure or nitrogen fertilisers, and do not use it at all if coal, painted wood, plastic or glossy paper was burnt in the firebox.',
  'peat.ash.s4.title': 'Whatever is left over',
  'peat.ash.s4.text':
    'In winter, cold ash also works as grit on icy paths. Whatever you do not use, dispose of according to your municipality’s waste rules.',
  'peat.ash.table.title': 'What the ash contains',
  'peat.ash.table.lead':
    'The manufacturer’s laboratory analysis of ash from burnt peat briquettes. Calcium ({calcium}) and the high pH ({ph}) stand out; there is little potassium or nitrogen.',
  'peat.ash.table.note': 'Figures are the manufacturer’s and may vary from batch to batch.',
  'peat.ash.row.ash': 'Ash content',
  'peat.ash.row.organic': 'Organic matter',
  'peat.ash.row.carbon': 'Total carbon (C)',
  'peat.ash.row.nitrogen': 'Total nitrogen (N)',
  'peat.ash.row.phosphorus': 'Total phosphorus (P₂O₅)',
  'peat.ash.row.potassium': 'Total potassium (K₂O)',
  'peat.ash.row.calcium': 'Calcium (Ca)',
  'peat.ash.row.magnesium': 'Magnesium (Mg)',
  'peat.ash.row.copper': 'Copper (Cu)',
  'peat.ash.row.zinc': 'Zinc (Zn)',
  'peat.ash.row.cobalt': 'Cobalt (Co)',
  'peat.ash.row.nickel': 'Nickel (Ni)',
  'peat.ash.row.manganese': 'Manganese (Mn)',
  'peat.ash.row.ph': 'pH',

  'peat.faq.eyebrow': 'FAQ',
  'peat.faq.title': 'Frequently asked questions about peat briquettes',
  'peat.faq.q1': 'What is a peat briquette?',
  'peat.faq.a1':
    'A peat briquette is a solid fuel made from milled peat, dried and pressed under high pressure into dense briquettes without any binder. Its calorific value is {calorific}, and a tonne of briquettes gives about as much heat as {equiv} of natural gas.',
  'peat.faq.q2': 'How long does a peat briquette burn?',
  'peat.faq.a2':
    'With the air supply turned down after lighting, a full firebox smoulders for several hours — {burn}, according to manufacturers. The actual time depends on the stove, the draught and how full the firebox is.',
  'peat.faq.q3': 'Can I burn peat briquettes in a pellet boiler?',
  'peat.faq.a3':
    'No. A pellet burner feeds fuel automatically and needs pellets of a fixed size. Peat briquettes are for manually loaded stoves, cookers, closed fireplace inserts and solid-fuel boilers. For a pellet boiler, choose our ENplus A1 wood pellets.',
  'peat.faq.q4': 'Peat briquettes or wood briquettes — which should I choose?',
  'peat.faq.a4':
    'Both suit manually loaded stoves and solid-fuel boilers. Wood briquettes give a little more heat per kilogram ({woodCalorific}, against {calorific} for peat), burn hotter and faster with a livelier flame, and leave little ash. Peat briquettes smoulder longer and more evenly, which makes them the better choice for the night, but they leave noticeably more ash. Many people combine the two: wood briquettes to heat up quickly, peat briquettes to hold the heat for hours.',
  'peat.faq.q5': 'How much do peat briquettes cost?',
  'peat.faq.a5':
    'Peat briquettes cost {price} {perTon} (one pallet: {packaging}), the retail price from 1 pallet. {vatNote} From {min} tonnes (a full truck) we quote a wholesale price. The briquettes are in stock: collect in Loo or order delivery.',
  'peat.faq.q6': 'Can peat briquette ash be used in the garden?',
  'peat.faq.a6':
    'Yes, in moderation. The ash is rich in calcium ({calcium}) and strongly alkaline (pH {ph}), so in the garden it works mainly like lime; it holds little potassium or nitrogen. Spread cold ash thinly on acidic soil, but not under acid-loving plants or on potato beds. There is more of it than with wood briquettes, so the ash pan needs emptying more often.',
  'peat.faq.q7': 'How should peat briquettes be stored?',
  'peat.faq.a7':
    'Keep them dry, under cover and off the ground — on a pallet or a shelf in a shed or boiler room. Briquettes that take on moisture give less heat and can crumble.',

  'peat.faq.q8': 'How are the peat briquettes packed?',
  'peat.faq.a8':
    'Peat briquettes come in packs on pallets: one pallet holds {packaging}. For a quote, tell us the quantity you need and the delivery address.',



  // Peat briquette card in the home page's product grid (02.12.2026).
  'specs.peat.desc':
    'For stoves and solid-fuel boilers: dried peat pressed under high pressure, burning long and evenly through the night.',
  'specs.peat.badge': 'Long-lasting heat',
  // Pre-fills the contact form's message when a product card's button is used.
  'contact.quote.prefill': 'I would like a price quote for: {product}.',
  'calc.eyebrow': 'Order calculator',
  'calc.title': 'Work out your order',
  'calc.subtitle':
    'Pick the fuel, the packaging and the quantity — see the total weight, the number of packs and the approximate heat energy at once.',
  'calc.fuel': 'Fuel',
  'calc.quantity': 'Quantity (pallets / Big Bags)',
  'calc.less': 'Less',
  'calc.more': 'More',
  'calc.result.title': 'Your order',
  'calc.result.weight': 'Total weight',
  'calc.result.packs': 'Packs',
  'calc.result.energy': 'Heat energy',
  'calc.result.energyNote': 'Approximate, from the calorific value',
  'calc.truck': 'Full truckload (24 t)',
  'calc.unit.bags': '{n} bags',
  'calc.unit.bigbags': '{n} Big Bag',
  'calc.unit.packs': '{n} packs',
  'calc.cta': 'Request a quote for this quantity',
  'calc.summary': '{quantity} {format}: {weight} kg in total ({packs}).',
  'calc.noscript': 'The calculator needs JavaScript. Write to us and we will prepare a quote.',
};

/* -------------------------------------------------------------------------- */
/* Polish — /pl/                                                              */
/* -------------------------------------------------------------------------- */

const pl: Dictionary = {
  'meta.title': 'Pellet drzewny ENplus A1 z dostawą do Polski | KR Wood',
  'meta.description':
    'Pellet drzewny ENplus A1 z Estonii, 6 mm i 8 mm. Wysoka wartość opałowa, niska zawartość popiołu, 100% drewno iglaste. Dostawa do Polski i całej UE.',
  'meta.ogAlt': 'KR Wood pellet drzewny premium',

  'a11y.skipToContent': 'Przejdź do treści głównej',
  'a11y.openMenu': 'Otwórz menu',
  'a11y.closeMenu': 'Zamknij menu',
  'a11y.chooseLanguage': 'Wybierz język',
  'a11y.backToTop': 'Powrót do góry',
  'a11y.homepage': 'KR Wood — strona główna',

  // --- Shared labels and units ---------------------------------------------
  'breadcrumb.home': 'Strona główna',
  'answer.title': 'W skrócie',
  'unit.mm': 'mm',
  'unit.kg': 'kg',
  'unit.t': 't',
  'unit.kwh': 'kWh',
  'unit.mgkg': 'mg/kg',

  'nav.features': 'Zalety',
  'nav.specs': 'Produkty',
  'nav.packaging': 'Opakowania',
  'nav.contact': 'Kontakt',
  'nav.cta': 'Zapytaj o ofertę',

  'hero.badge': 'Certyfikat ENplus® A1',
  'hero.title': 'Pellet drzewny premium',
  'hero.titleAccent': 'Dla Twojego domu',
  'hero.subtitle':
    '100% naturalne drewno iglaste bez klejów i dodatków chemicznych. Wysoka wartość opałowa i niska zawartość popiołu. Sprzedajemy detalicznie od 1 palety w magazynie w Loo pod Tallinnem i hurtowo, pełnymi ciężarówkami od {min} ton, z dostawą do Polski.',
  'hero.ctaPrimary': 'Zamów teraz',
  'hero.ctaSecondary': 'Zobacz produkty',
  'hero.ctaB2b': 'Sprzedaż hurtowa dla firm',
  'hero.trustCertified': 'certyfikowane',
  'hero.stat1Value': '4,9+',
  'hero.stat1Unit': 'kWh/kg',
  'hero.stat1Label': 'Wartość opałowa',
  'hero.stat2Value': '< 0,5',
  'hero.stat2Unit': '%',
  'hero.stat2Label': 'Zawartość popiołu',
  'hero.stat3Value': '< 8',
  'hero.stat3Unit': '%',
  'hero.stat3Label': 'Wilgotność',

  'features.eyebrow': 'Dlaczego KR Wood',
  'features.title': 'Czyste ciepło, na którym możesz polegać',
  'features.subtitle':
    'Nasz pellet jest prasowany ze świeżych trocin drewna iglastego, bez środków wiążących. Każda partia przechodzi kontrolę jakości, aby Twój kocioł pracował bezawaryjnie przez cały sezon grzewczy.',
  'features.heat.title': 'Wysoka wartość opałowa',
  'features.heat.text':
    'Ponad 4,9 kWh/kg oznacza więcej ciepła z każdego worka i zauważalnie niższe zużycie paliwa w skali sezonu.',
  'features.ash.title': 'Niska zawartość popiołu',
  'features.ash.text':
    'Poniżej 0,5% popiołu utrzymuje kocioł i komin w czystości, ograniczając konserwację i usuwanie popiołu do minimum.',
  'features.eco.title': '100% ekologiczny',
  'features.eco.text':
    'Wyłącznie czyste drewno — bez klejów, barwników i dodatków chemicznych. Paliwo neutralne pod względem CO₂ i w pełni odnawialne.',
  'features.quality.title': 'Jakość ENplus® A1',
  'features.quality.text':
    'Każda partia spełnia rygorystyczną normę europejską: stała średnica, wysoka gęstość i minimalna zawartość frakcji drobnych.',

  'specs.eyebrow': 'Produkty',
  'specs.title': 'Pellet i dane techniczne',
  'specs.subtitle':
    'Pellet drzewny ENplus A1 w dwóch średnicach, 6 mm i 8 mm, oraz pellet ligninowy 8 mm do zastosowań przemysłowych. Wybierz produkt dopasowany do swojego kotła i zastosowania.',
  'specs.d6.title': 'Pellet 6 mm',
  'specs.d6.desc': 'Uniwersalny wybór do kotłów domowych, kominków na pellet i mniejszych instalacji.',
  'specs.d6.badge': 'Najpopularniejszy',
  'nav.pellet6': 'Pellet 6 mm',
  'nav.pellet8': 'Pellet 8 mm',
  'category.woodPellets': 'Pellet drzewny',
  'specs.more': 'Zobacz szczegóły',
  'pellet6.meta.title': 'Pellet 6 mm ENplus A1 — dostawa z Estonii | KR Wood',
  'pellet6.meta.description':
    'Pellet drzewny 6 mm ENplus A1 do kotłów domowych, kominków na pellet i mniejszych instalacji. ≥ 4,9 kWh/kg, popiół ≤ 0,5 %. Dostawa z Estonii lub odbiór w Loo.',
  'pellet6.hero.title': 'Pellet 6 mm',
  'pellet6.hero.titleAccent': 'Do kotłów domowych i kominków',
  'pellet6.answer.text':
    'KR-Wood OÜ sprzedaje certyfikowany pellet drzewny 6 mm klasy ENplus® A1 w cenie {price} za tonę (w tym {vat}% estońskiego VAT): w workach po {bagKg} kg na palecie ({bags}, {palletKg} kg) albo w big bagu {bigBagKg} kg. Wartość opałowa {calorific}, zawartość popiołu {ash}. Do Polski dostarczamy pełnymi ciężarówkami po {min} ton; w Estonii dowozimy od 1 palety, a towar można też odebrać w magazynie w Loo ({street}, przy granicy Tallinna).',
  'pellet6.overview.eyebrow': 'Produkt',
  'pellet6.overview.title': 'Pellet 6 mm w jakości ENplus A1',
  'pellet6.overview.p1':
    'Nasz pellet 6 mm jest prasowany ze świeżych trocin drewna iglastego (sosna, świerk), bez klejów, środków wiążących i dodatków chemicznych. Spełnia klasę ENplus A1 — najwyższy poziom europejskiego certyfikatu jakości pelletu drzewnego.',
  'pellet6.overview.p2':
    'Średnica 6 mm to uniwersalny wybór do kotłów domowych, kominków na pellet i mniejszych instalacji. W razie wątpliwości sprawdź, jaką średnicę zaleca producent Twojego kotła.',
  'pellet6.benefits.title': 'Dlaczego pellet 6 mm',
  'pellet6.specs.title': 'Parametry pelletu 6 mm',
  'pellet6.specs.subtitle': 'Parametry klasy ENplus A1, opakowania i cena za tonę.',
  'pellet6.fit.title': 'Gdzie stosować pellet 6 mm',
  'pellet6.fit.i1': 'Domowe kotły na pellet',
  'pellet6.fit.i2': 'Kominki na pellet',
  'pellet6.fit.i3': 'Automatyczne palniki pelletowe',
  'pellet6.fit.i4': 'Instalacje grzewcze w domach jednorodzinnych',
  'pellet6.limit.i1': 'Kotły, dla których producent przewidział pellet 8 mm',
  'pellet6.compare.title': 'Pellet 6 mm czy 8 mm?',
  'pellet6.compare.lead':
    'Oba mają tę samą jakość ENplus A1 — taką samą wartość opałową, zawartość popiołu i wilgotność. Różnią się średnicą i zastosowaniem.',
  'pellet6.compare.use': 'Przeznaczenie',
  'pellet6.compare.price': 'Cena za tonę',
  'pellet6.compare.grade': 'Klasa jakości',
  'pellet6.compare.link': 'Zobacz pellet 8 mm',
  'pellet6.faq.eyebrow': 'FAQ',
  'pellet6.faq.title': 'Pellet 6 mm — najczęstsze pytania',
  'pellet6.faq.q1': 'Do jakich kotłów i kominków jest pellet 6 mm?',
  'pellet6.faq.a1':
    'Średnica 6 mm to uniwersalny wybór do kotłów domowych, kominków na pellet i mniejszych instalacji. Odpowiednią średnicę określa producent urządzenia, dlatego przed zakupem sprawdź w instrukcji, jaki pellet zaleca.',
  'pellet6.faq.q2': 'Ile kosztuje pellet 6 mm?',
  'pellet6.faq.a2':
    'Pellet 6 mm ENplus A1 kosztuje {price} {perTon}; to cena detaliczna od 1 palety lub big baga. {vatNote} Paleta worków po {bagKg} kg ({palletKg} kg) kosztuje {palletPrice}, big bag {bigBagKg} kg — {bigBagPrice}. Od {min} ton (pełna ciężarówka) przygotujemy ofertę hurtową.',
  'pellet6.faq.q3': 'Czym różni się pellet 6 mm od 8 mm?',
  'pellet6.faq.a3':
    'Jakość jest taka sama: ENplus A1, wartość opałowa {calorific}, zawartość popiołu {ash} i wilgotność {moisture}. Różni się średnica: 6 mm pasuje do kotłów domowych, kominków na pellet i mniejszych instalacji, a 8 mm do większych kotłowni, palników przemysłowych i dużego zużycia.',
  'pellet6.faq.q4': 'W jakim opakowaniu jest pellet 6 mm?',
  'pellet6.faq.a4':
    'Worki 15 kg na paletach (65 worków, 975 kg na palecie, zabezpieczone folią termokurczliwą i odporne na warunki atmosferyczne) albo big bag 1000 kg z uchwytami do podnoszenia i wysypem dolnym. Worki sprawdzają się w gospodarstwach domowych, a big bag to najbardziej ekonomiczny sposób magazynowania większych ilości.',
  'pellet6.faq.q5': 'Dokąd dostarczacie pellet 6 mm?',
  'pellet6.faq.a5':
    'Do Polski i każdego innego kraju dostarczamy pellet w kontenerach i pełnymi ciężarówkami (24 t). W Estonii, w tym w Tallinnie i regionie Harju, dowozimy z rozładunkiem od 1 palety. Towar można też odebrać w magazynie w Loo ({street}), 3 minuty jazdy od granicy Tallinna.',
  'pellet6.faq.q6': 'Czy pellet zawiera dodatki?',
  'pellet6.faq.a6':
    'Nie. Pellet jest prasowany ze świeżych trocin drewna iglastego (sosna, świerk), bez klejów, środków wiążących i dodatków chemicznych — to w 100% naturalne, odnawialne paliwo.',

  // --- 8 mm pellets page (shares the 6 mm page’s component) -----------------
  'pellet8.meta.title': 'Pellet 8 mm ENplus A1 do kotłowni — z Estonii | KR Wood',
  'pellet8.meta.description':
    'Pellet drzewny 8 mm ENplus A1 do mocnych kotłów i kotłowni: {calorific}, popiół {ash}. Worki {bagKg} kg lub big bagi {bigBagKg} kg. Do Polski pełne ciężarówki {min} t.',
  'pellet8.hero.title': 'Pellet 8 mm',
  'pellet8.hero.titleAccent': 'Do mocnych kotłów i kotłowni',
  'pellet8.answer.text':
    'KR-Wood OÜ sprzedaje pellet drzewny 8 mm klasy ENplus® A1 w cenie {price} za tonę (w tym {vat}% estońskiego VAT): w workach po {bagKg} kg na palecie ({palletKg} kg) albo w big bagu {bigBagKg} kg. Granulat ze 100% drewna iglastego ma wartość opałową {calorific} i zawartość popiołu {ash}. Do Polski dostarczamy pełnymi ciężarówkami po {min} ton; z magazynu w Loo ({street}, przy granicy Tallinna) wydajemy towar od 1 palety.',
  'pellet8.overview.title': 'Pellet 8 mm w jakości ENplus A1',
  'pellet8.overview.p1':
    'To samo drewno, tylko w większym rozmiarze: świeże trociny iglaste (sosna, świerk) sprasowane bez klejów, środków wiążących i dodatków chemicznych. Klasa ENplus A1 to najwyższy poziom europejskiego certyfikatu jakości pelletu.',
  'pellet8.overview.p2':
    'Grubszego granulatu wymagają urządzenia, których podajnik i palnik są do niego dobrane: mocne kotły, kotłownie modułowe i palniki przemysłowe. Przed zakupem sprawdź dokumentację palnika, jest w niej podana dopuszczalna średnica.',
  'pellet8.benefits.title': 'Dlaczego kotłownie wybierają 8 mm',
  'pellet8.benefits.b1.title': 'Tyle samo ciepła co 6 mm',
  'pellet8.benefits.b1.text':
    'Wartość opałowa {calorific}. Średnica jej nie zmienia, więc zużycia nie trzeba przeliczać.',
  'pellet8.benefits.b2.title': 'Mniej przerw na czyszczenie',
  'pellet8.benefits.b2.text':
    'Zawartość popiołu {ash}: palnik i wymiennik ciepła dłużej pozostają czyste, a popiołu do wywiezienia jest mało.',
  'pellet8.benefits.b3.title': 'Wygodny załadunek dużych ilości',
  'pellet8.benefits.b3.text':
    'Big bag {bigBagKg} kg przenosi wózek widłowy za uchwyty, a wysyp dolny opróżnia go prosto do zasobnika.',
  'pellet8.benefits.b4.title': 'Równe podawanie',
  'pellet8.benefits.b4.text':
    'ENplus A1 oznacza równą średnicę, dużą gęstość i mało frakcji drobnych, więc podajnik pracuje równo.',
  'pellet8.specs.title': 'Parametry pelletu 8 mm',
  'pellet8.fit.title': 'Gdzie stosować pellet 8 mm',
  'pellet8.fit.i1': 'Mocne kotły na pellet w domach i firmach',
  'pellet8.fit.i2': 'Kotłownie modułowe',
  'pellet8.fit.i3': 'Kotłownie przemysłowe z palnikami na pellet 8 mm',
  'pellet8.limit.i1': 'Kominki na pellet i palniki przeznaczone do pelletu 6 mm',
  'pellet8.compare.title': 'Pellet 8 mm czy 6 mm?',
  'pellet8.compare.lead':
    'Wartość opałowa, popiół i wilgotność są takie same. Decyduje urządzenie: wymiar podajnika i średnica dopuszczona w dokumentacji palnika.',
  'pellet8.compare.link': 'Zobacz pellet 6 mm',
  'pellet8.faq.title': 'Pellet 8 mm — najczęstsze pytania',
  'pellet8.faq.q1': 'Czym pellet 8 mm różni się od 6 mm?',
  'pellet8.faq.a1':
    'Tylko średnicą. Oba mają klasę ENplus A1: wartość opałowa {calorific}, zawartość popiołu {ash}, wilgotność {moisture}. Pellet 8 mm jest do mocnych kotłów i kotłowni, 6 mm do kotłów domowych i kominków na pellet.',
  'pellet8.faq.q2': 'Ile kosztuje pellet 8 mm i w jakich opakowaniach go kupię?',
  'pellet8.faq.a2':
    'Pellet 8 mm kosztuje {price} {perTon}; to cena detaliczna od 1 palety lub big baga. {vatNote} Paleta worków po {bagKg} kg ({bags}, {palletKg} kg) kosztuje {palletPrice}, big bag {bigBagKg} kg — {bigBagPrice}.',
  'pellet8.faq.q3': 'Jak odebrać pellet 8 mm: dostawa czy odbiór własny?',
  'pellet8.faq.a3':
    'Do Polski dostarczamy pełne ciężarówki po {min} ton pod wskazany adres. Mniejsze ilości można odebrać w magazynie w Loo ({street}, przy granicy Tallinna), {hours}, albo zamówić z dostawą na terenie Estonii.',
  'pellet8.faq.q4': 'Czy sprzedajecie pellet 8 mm hurtowo?',
  'pellet8.faq.a4':
    'Tak, pełnymi ciężarówkami od {min} ton: do Estonii, krajów bałtyckich i całej UE, ze świadectwem jakości dla każdej partii. Cenę hurtową podajemy na zapytanie.',
  'pellet8.faq.q5': 'Skąd mam wiedzieć, czy mój kocioł wymaga pelletu 8 mm?',
  'pellet8.faq.a5':
    'Zajrzyj do dokumentacji kotła lub palnika: producent podaje tam dopuszczalną średnicę. Jeśli jest 6 mm, pellet 8 mm się nie nada, bo podajnik może się zablokować. Bez dokumentacji zapytaj producenta albo sprzedawcę kotła.',
  'specs.d8.title': 'Pellet 8 mm',
  'specs.d8.desc': 'Przeznaczony do większych kotłowni, palników przemysłowych i dużego zużycia.',
  'specs.d8.badge': 'Przemysłowy',
  'specs.lignin.title': 'Pellet ligninowy 8 mm',
  'specs.lignin.desc':
    'Lignina to naturalny polimer, który nadaje drewnu wytrzymałość — i jedna z najbardziej energetycznych frakcji biomasy. Sprasowana w pellet 8 mm i dostarczana w big bagach 1000 kg spala się goręcej niż zwykły pellet drzewny i znajduje zastosowanie w wielu branżach.',
  'specs.lignin.badge': 'Biopaliwo i surowiec przemysłowy',
  'specs.table.param': 'Parametr',
  'specs.table.value': 'Wartość',
  'specs.tabs.label': 'Wybierz zastosowanie',
  'specs.tabs.all': 'Wszystkie produkty',
  'specs.tabs.home': 'Do domu',
  'specs.tabs.boiler': 'Kotłownie',
  'specs.tabs.industrial': 'Lignina przemysłowa',
  'specs.row.diameter': 'Średnica',
  'specs.row.length': 'Długość',
  'specs.row.calorific': 'Wartość opałowa',
  'specs.row.ash': 'Zawartość popiołu',
  'specs.row.moisture': 'Wilgotność',
  'specs.row.density': 'Gęstość nasypowa',
  'specs.row.fines': 'Frakcje drobne',
  'specs.row.material': 'Surowiec',
  'specs.value.material': 'Drewno iglaste (sosna, świerk)',
  'specs.value.length': '10–40 mm',
  'specs.value.calorific': '≥ 4,9 kWh/kg',
  'specs.value.ash': '≤ 0,5 %',
  'specs.value.moisture': '≤ 8 %',
  'specs.value.density': '≥ 650 kg/m³',
  'specs.value.fines': '≤ 1 %',
  'specs.row.retailPrice': 'Cena detaliczna',
  'specs.row.wholesalePrice': 'Cena hurtowa',
  'specs.value.retail': '{price} {perTon}, w tym {vat}% VAT',
  'specs.value.wholesale': 'Na zapytanie, od {min} ton (pełna ciężarówka)',

  'price.label': 'Cena',
  'price.perTon': 'za tonę',
  // "estońskiego" on purpose: Polish VAT is 23%, and a bare 24% reads as a typo.
  'price.vatIncluded': 'Zawiera {vat}% estońskiego VAT',
  'price.netLabel': 'netto (bez VAT)',
  'price.wholesaleNote': 'Hurt od {min} ton: cena na zapytanie',
  'price.retail.palletOrBigbag': 'Cena detaliczna od 1 palety lub big baga',
  'price.retail.bigbag': 'Cena detaliczna od 1 big baga',
  'price.retail.pallet': 'Cena detaliczna od 1 palety',

  'packaging.eyebrow': 'Opakowania',
  'packaging.title': 'Opakowania i dostawa',
  'packaging.subtitle':
    'Wybierz format dopasowany do swoich możliwości magazynowych. Wszystkie palety są foliowane i odporne na warunki atmosferyczne.',
  'packaging.bags.title': 'Worki 15 kg na palecie',
  'packaging.bags.desc':
    '65 worków na palecie, łącznie 975 kg. Łatwe w transporcie i przechowywaniu — idealne dla gospodarstw domowych.',
  'packaging.bags.spec1': '65 worków × 15 kg',
  'packaging.bags.spec2': '975 kg na palecie',
  'packaging.bags.spec3': 'Ochronna folia termokurczliwa',
  'packaging.bigbag.title': 'Big Bag 1000 kg',
  'packaging.bigbag.desc':
    'Worek big bag z uchwytami do podnoszenia i wysypem dolnym. Najbardziej ekonomiczny sposób magazynowania większych ilości.',
  'packaging.bigbag.spec1': 'Worek 1000 kg',
  'packaging.bigbag.spec2': 'Uchwyty do podnoszenia',
  'packaging.bigbag.spec3': 'Wysyp dolny',
  'packaging.delivery.title': 'Dostawa do Polski i eksport',
  'packaging.delivery.desc':
    'Dostarczamy pellet do Polski i do każdego innego kraju, w kontenerach i pełnymi ładunkami samochodowymi. W Estonii, w tym w Tallinnie i regionie Harju, dowozimy od 1 palety. Towar można też odebrać w magazynie w Loo, 3 minuty jazdy od granicy Tallinna.',
  'packaging.delivery.spec1': 'Dostawa do Polski',
  'packaging.delivery.spec2': 'Estonia, kraje bałtyckie i UE',
  'packaging.delivery.spec3': 'Pełne ładunki 24 t',
  'packaging.cta': 'Zapytaj o wycenę',

  // --- Where a product fits, fuel comparison, pickup and delivery -----------
  'fit.yes': 'Gdzie się sprawdzi',
  'fit.no': 'Gdzie się nie sprawdzi',
  'fit.limit.woodStoves':
    'Piece i kominki na drewno bez palnika pelletowego: do nich pasuje brykiet torfowy',
  'compare.eyebrow': 'Porównanie',
  'compare.title': 'Porównaj cztery paliwa',
  'compare.lead':
    'Pellet, lignina i brykiet torfowy w jednej tabeli: cena, opakowanie, wartość opałowa i odpowiednie urządzenie. Ceny detaliczne, od 1 palety lub big baga.',
  'compare.col.fuel': 'Paliwo',
  'compare.col.price': 'Cena (z VAT {vat}%)',
  'compare.col.use': 'Do jakich urządzeń',
  'compare.peatAsh': 'Wyższa niż w pellecie',
  'compare.use.pellet6': 'Domowe kotły na pellet, kominki na pellet, palniki automatyczne',
  'compare.use.pellet8': 'Mocne kotły na pellet, kotłownie modułowe i przemysłowe',
  'compare.use.lignin': 'Przemysłowe kotły na paliwo stałe i pellet, elektrociepłownie',
  'compare.use.peat':
    'Piece i kuchnie na drewno, zamknięte wkłady kominkowe, kotły na paliwo stałe',
  'local.eyebrow': 'Magazyn i dostawa',
  'local.title': 'Odbiór przy granicy Tallinna (Loo) i dostawa w regionie Harju',
  'local.pickup.title': 'Odbiór własny',
  'local.pickup.text':
    '{street}, Loo — 3 minuty jazdy od granicy Tallinna i dzielnicy Lasnamäe. Od 1 palety lub big baga, {hours}.',
  'local.delivery.title': 'Dostawa z rozładunkiem',
  'local.delivery.text':
    'Dowozimy w Tallinnie, Maardu, Viimsi, gminach Rae i Jõelähtme, w całym regionie Harju i w pozostałej części Estonii. Rozładunek windą samochodową i wózkiem paletowym albo żurawiem HDS.',
  'local.wholesale.title': 'Hurt pełnymi ciężarówkami',
  'local.wholesale.text':
    'Od {min} ton do Polski, Estonii, krajów bałtyckich i całej UE, ze świadectwem jakości dla każdej partii. Cena hurtowa na zapytanie.',

  'faq.eyebrow': 'FAQ',
  'faq.title': 'Najczęściej zadawane pytania o pellet drzewny',
  'faq.search': 'Szukaj w pytaniach',
  'faq.noResults': 'Nic nie znaleziono. Spróbuj innego słowa lub zapytaj nas bezpośrednio.',
  'faq.topic.all': 'Wszystkie',
  'faq.topic.products': 'Produkty i parametry',
  'faq.topic.price': 'Cena i opakowanie',
  'faq.topic.storage': 'Przechowywanie',
  'faq.topic.delivery': 'Dostawa',
  'faq.q1': 'Pellet 6 mm czy 8 mm?',
  'faq.a1':
    'Oba mają tę samą jakość ENplus A1: wartość opałową {calorific}, zawartość popiołu {ash} i wilgotność {moisture}. Różnią się średnicą. Pellet 6 mm to uniwersalny wybór do kotłów domowych, kominków na pellet i mniejszych instalacji, a pellet 8 mm jest przeznaczony do większych kotłowni, palników przemysłowych i dużego zużycia. W razie wątpliwości sprawdź, jaką średnicę zaleca producent Twojego kotła.',
  'faq.q2': 'Co oznacza ENplus A1?',
  'faq.a2':
    'ENplus to europejski certyfikat jakości pelletu drzewnego, a A1 to jego najwyższa klasa jakości. Oznacza stałą średnicę, wysoką gęstość, niską zawartość popiołu i minimalną ilość frakcji drobnych — pellet spala się czysto, a kocioł i komin pozostają czyste.',
  'faq.q3': 'Ile kosztuje pellet drzewny?',
  'faq.a3':
    'Pellet drzewny ENplus A1 kosztuje {price6} {perTon} w średnicy 6 mm i {price8} {perTon} w średnicy 8 mm; to cena detaliczna od 1 palety lub big baga. {vatNote} Od {min} ton (pełna ciężarówka) przygotujemy ofertę hurtową. Aby otrzymać dokładną wycenę, podaj ilość, opakowanie i adres dostawy.',
  'faq.q4': 'Worki 15 kg czy big bag?',
  'faq.a4':
    'Worki 15 kg dostarczamy na paletach: 65 worków, 975 kg na palecie, zabezpieczonych folią termokurczliwą i odpornych na warunki atmosferyczne. Są łatwe w transporcie i przechowywaniu, dlatego idealnie sprawdzają się w gospodarstwach domowych. Big bag 1000 kg ma uchwyty do podnoszenia i wysyp dolny — to najbardziej ekonomiczny sposób magazynowania większych ilości.',
  'faq.q5': 'Jak przechowywać pellet drzewny?',
  'faq.a5':
    'Pellet trzeba chronić przed wilgocią: wilgoć niszczy pellet i obniża jego wartość opałową. Nasze palety są foliowane i odporne na warunki atmosferyczne, ale otwarte worki i big bagi najlepiej trzymać w pomieszczeniu lub pod dachem.',
  'faq.q6': 'Dokąd dostarczacie pellet drzewny?',
  'faq.a6':
    'Do Polski i każdego innego kraju dostarczamy pellet w kontenerach i pełnymi ciężarówkami (24 t). W Estonii, w tym w Tallinnie i regionie Harju, dowozimy od 1 palety, a towar można też odebrać w magazynie w Loo ({street}), 3 minuty jazdy od granicy Tallinna.',
  'faq.q7': 'Czy pellet zawiera dodatki?',
  'faq.a7':
    'Nie. Pellet jest prasowany ze świeżych trocin drewna iglastego (sosna, świerk), bez klejów, środków wiążących i dodatków chemicznych — to w 100% naturalne, odnawialne paliwo.',

  'contact.eyebrow': 'Kontakt',
  'contact.title': 'Zapytaj o indywidualną ofertę',
  'contact.subtitle':
    'Napisz nam, jakiej ilości i adresu dostawy potrzebujesz, a odpowiemy z wyceną w ciągu jednego dnia roboczego.',
  'contact.form.legend': 'Formularz zapytania',
  'contact.form.name': 'Imię i nazwisko',
  'contact.form.namePlaceholder': 'Twoje imię lub nazwa firmy',
  'contact.form.email': 'E-mail',
  'contact.form.emailPlaceholder': 'twoj@email.pl',
  'contact.form.phone': 'Telefon',
  'contact.form.phonePlaceholder': '+48 512 345 678',
  'contact.form.message': 'Wiadomość',
  'contact.form.messagePlaceholder': 'Potrzebna ilość, opakowanie (worki 15 kg / Big Bag) i adres dostawy…',
  'contact.form.optional': 'opcjonalnie',
  'contact.form.submit': 'Wyślij zapytanie',
  'contact.form.sending': 'Wysyłanie…',
  'contact.form.success': 'Dziękujemy! Twoje zapytanie zostało wysłane. Odezwiemy się w ciągu jednego dnia roboczego.',
  'contact.form.error': 'Wysyłanie nie powiodło się. Spróbuj ponownie lub zadzwoń do nas bezpośrednio.',
  'contact.form.errorRequired': 'To pole jest wymagane',
  'contact.form.errorEmail': 'Podaj poprawny adres e-mail',
  'contact.form.consent': 'Wyrażam zgodę na przetwarzanie moich danych w celu udzielenia odpowiedzi na zapytanie.',
  'contact.form.privacyLink': 'Polityka prywatności',
  'contact.info.title': 'Dane kontaktowe',
  'contact.info.phone': 'Telefon',
  'contact.info.email': 'E-mail',
  'contact.info.address': 'Adres',
  'contact.info.hours': 'Godziny otwarcia',
  'contact.info.hoursValue': 'Pn–Pt 9:00–17:00',
  'contact.info.company': 'Firma',
  'contact.info.regCode': 'Numer rejestrowy',
  'contact.info.vat': 'Numer VAT',
  'contact.info.country': 'Estonia',
  'contact.whatsapp': 'Napisz na WhatsAppie',
  'contact.quick.call': 'Zadzwoń',
  'contact.quick.email': 'Napisz e-mail',
  'contact.role.legend': 'Kim jesteś?',
  'contact.role.private': 'Klient prywatny',
  'contact.role.company': 'Firma (z VAT)',
  'contact.warehouse.title': 'Magazyn w Loo, przy granicy Tallinna',
  'contact.warehouse.text':
    'Zamówienie można odebrać osobiście, od 1 palety: magazyn jest 3 minuty jazdy od granicy Tallinna i dzielnicy Lasnamäe. Dowozimy też w Tallinnie i całym regionie Harju.',
  'contact.warehouse.map': 'Pokaż na mapie',
  'bar.call': 'Zadzwoń',
  'contact.whatsappMessage':
    'Dzień dobry! Chciałbym poprosić o ofertę na pellet drzewny.',

  // --- Order card and order form -------------------------------------------
  'order.stock': 'Na stanie w Loo',
  'order.quick': 'Złóż zamówienie',
  'order.whatsappMessage': 'Dzień dobry! Chcę zamówić: {product}.',
  'order.eyebrow': 'Zamówienie',
  'order.title': 'Oblicz cenę i zamów',
  'order.subtitle':
    'Wybierz produkt i ilość, a od razu zobaczysz cenę towaru. Zamówienie i dostawę potwierdzimy w ciągu jednego dnia roboczego.',
  'order.product': 'Produkt',
  'order.quantity': 'Ilość',
  'order.format.bags': 'Paleta {palletKg} kg ({bags} × {bagKg} kg)',
  'order.format.bigbag': 'Big bag {bigBagKg} kg',
  'order.format.pallet': 'Paleta {peatPalletKg} kg ({packs})',
  'order.format.tons': 'W tonach',
  'order.method': 'Sposób odbioru',
  'order.pickup': 'Odbiór własny: {street}, Loo',
  'order.delivery': 'Dostawa pod adres',
  'order.address': 'Adres dostawy',
  'order.addressPlaceholder': 'Ulica, numer, miejscowość',
  'order.contactHint': 'Telefon lub e-mail, wystarczy jedno.',
  'order.total': 'Cena towaru',
  'order.deliveryNote': 'Koszt dostawy podamy w odpowiedzi.',
  'order.wholesaleTotal': 'Cena hurtowa na zapytanie',
  'order.submit': 'Wyślij zamówienie',

  'footer.tagline':
    'Pellet drzewny premium z Estonii. Jakość ENplus A1, niezawodna dostawa i uczciwe ceny.',
  'footer.navTitle': 'Nawigacja',
  'footer.contactTitle': 'Kontakt',
  'footer.legalTitle': 'Informacje prawne',
  'footer.privacy': 'Polityka prywatności',
  'footer.rights': 'Wszelkie prawa zastrzeżone.',
  'footer.visitsTotal': 'Wszystkich wizyt',
  'footer.visitsToday': 'Dziś',
  'footer.socialTitle': 'Obserwuj nas',
  'footer.registry': 'Dane firmy w rejestrze',

  'privacy.meta.title': 'Polityka prywatności | KR Wood',
  'privacy.meta.description':
    'Polityka prywatności KR Wood — jak zbieramy, wykorzystujemy i chronimy Twoje dane osobowe zgodnie z RODO.',
  'privacy.title': 'Polityka prywatności',
  'privacy.updated': 'Ostatnia aktualizacja',
  'privacy.intro':
    'KR Wood szanuje Twoją prywatność i przetwarza dane osobowe zgodnie z Ogólnym rozporządzeniem o ochronie danych Unii Europejskiej (RODO). Niniejsza polityka wyjaśnia, jakie dane zbieramy i w jaki sposób je wykorzystujemy.',
  'privacy.s1.title': 'Jakie dane zbieramy',
  'privacy.s1.body':
    'Gdy wypełniasz formularz kontaktowy lub zamówienia, zbieramy Twoje imię i nazwisko, adres e-mail, numer telefonu, treść wiadomości oraz dane zamówienia, w tym adres dostawy. Podajesz je dobrowolnie.',
  'privacy.s2.title': 'Jak wykorzystujemy dane',
  'privacy.s2.body':
    'Wykorzystujemy Twoje dane wyłącznie w celu udzielenia odpowiedzi na zapytanie, przygotowania wyceny i realizacji ewentualnego zamówienia. Nie wykorzystujemy Twoich danych do celów marketingowych bez odrębnej zgody.',
  'privacy.s3.title': 'Udostępnianie danych',
  'privacy.s3.body':
    'Nie sprzedajemy ani nie wynajmujemy Twoich danych osobowych podmiotom trzecim. Dane mogą być udostępniane wyłącznie partnerom logistycznym w celu realizacji zamówienia lub organom władzy, gdy wymaga tego prawo.',
  'privacy.s4.title': 'Okres przechowywania',
  'privacy.s4.body':
    'Dane z zapytań przechowujemy do 24 miesięcy od ostatniego kontaktu, po czym są usuwane. Dokumenty księgowe przechowujemy przez okres wymagany przepisami prawa.',
  'privacy.s5.title': 'Pliki cookie',
  'privacy.s5.body':
    'Ta strona jest statyczna i nie używa plików cookie śledzących ani analityki podmiotów trzecich. Czcionki są serwowane z naszego własnego serwera, więc żadne Twoje dane nie są przekazywane do usług zewnętrznych. Licznik odwiedzin w stopce działa na naszym serwerze i przechowuje wyłącznie sumy zbiorcze; korzysta z pamięci sesji przeglądarki, aby nie liczyć tej samej wizyty dwukrotnie, i nie zapisuje żadnych danych osobowych.',
  'privacy.s5.titleAnalytics': 'Pliki cookie i analityka',
  'privacy.s5.bodyAnalytics':
    'Ta strona nie używa plików cookie śledzących. Do pomiaru liczby odwiedzin korzystamy z Cloudflare Web Analytics, które nie ustawia plików cookie, nie tworzy profili użytkowników i nie śledzi Cię na innych stronach — zbierane są wyłącznie dane zbiorcze, takie jak liczba odsłon i przybliżona lokalizacja na poziomie kraju. Podmiotem przetwarzającym jest Cloudflare, Inc. (USA). Czcionki są serwowane z naszego własnego serwera. Licznik odwiedzin w stopce działa na naszym serwerze i przechowuje wyłącznie sumy zbiorcze.',
  'privacy.s6.title': 'Twoje prawa',
  'privacy.s6.body':
    'Masz prawo żądać dostępu do swoich danych, ich sprostowania lub usunięcia, a także ograniczenia przetwarzania i przeniesienia danych. Aby skorzystać z tych praw, skontaktuj się z nami pod adresem e-mail podanym poniżej.',
  'privacy.s7.title': 'Kontakt',
  'privacy.s7.body': 'W sprawach dotyczących prywatności prosimy o kontakt pod adresem:',
  'privacy.back': 'Powrót na stronę główną',

  // --- Lignin pellets landing page ----------------------------------------
  'nav.lignin': 'Pellet ligninowy',

  'lignin.meta.title': 'Pellet ligninowy 8 mm hurt | Big Bag 1000 kg | KR Wood',
  'lignin.meta.description':
    'Pellet ligninowy 8 mm w big bagach 1000 kg — hurt prosto od producenta z Estonii. Pełne tiry 24 t, import pelletu z dostawą na terenie całej Polski.',
  'lignin.meta.imageAlt':
    'Kopiec pelletu ligninowego 8 mm na ciemnym drewnianym blacie, obok szklany słoiczek z próbką',

  'lignin.hero.badge': '8 mm · Big Bag 1000 kg',
  'lignin.hero.title': 'Pellet ligninowy',
  'lignin.hero.titleAccent': 'Biopaliwo i surowiec przemysłowy — hurt prosto od producenta z Estonii',
  'lignin.answer.text':
    'KR-Wood OÜ sprzedaje energetyczny pellet ligninowy 8 mm w cenie {price} za tonę (w tym {vat}% estońskiego VAT), w przemysłowych big bagach po {bigBagKg} kg. Wartość opałowa {calorific}, popiół {ash}, wilgotność {moisture}. Do Polski dostarczamy hurtowo, pełnymi ciężarówkami po {min} ton; w magazynie w Loo ({street}, przy granicy Tallinna) wydajemy już 1 big bag.',

  'lignin.overview.eyebrow': 'Opis produktu',
  'lignin.overview.title': 'Czym jest pellet ligninowy',
  'lignin.overview.p1':
    'Lignina jest drugim po celulozie najpowszechniejszym polimerem organicznym na Ziemi. To ona spaja włókna roślinne i nadaje drewnu sztywność. Wyodrębniona jako produkt uboczny przemysłu celulozowego i biorafinerii zawiera wyraźnie więcej energii niż otaczająca ją celuloza — i właśnie to czyni ją wartościowym paliwem.',
  'lignin.overview.p2':
    'Być może już używasz ligniny, nie zdając sobie z tego sprawy. W produkcji standardowego pelletu drzewnego lignina jest często wykorzystywana jako naturalne spoiwo zamiast skrobi: ciepło i ciśnienie zmiękczają własną ligninę drewna, która następnie twardnieje i spaja pellet, bez potrzeby stosowania syntetycznego kleju. Ten produkt koncentruje tę samą substancję w osobnym pellecie.',

  'lignin.benefits.title': 'Najważniejsze zalety',
  'lignin.benefits.b1.title': 'Wyższa wartość opałowa',
  'lignin.benefits.b1.text':
    'Lignina zawiera więcej energii w kilogramie niż celuloza, więc każda tona daje więcej ciepła niż zwykły pellet drzewny.',
  'lignin.benefits.b2.title': 'Logistyka gotowa na duże wolumeny',
  'lignin.benefits.b2.text':
    'Big bagi 1000 kg z uchwytami przenosi się wózkiem widłowym lub ładowarką teleskopową — bez ręcznego przenoszenia worków i rozbierania palet.',
  'lignin.benefits.b3.title': 'Materiał o podwójnym zastosowaniu',
  'lignin.benefits.b3.text':
    'Ten sam produkt służy jako stałe biopaliwo oraz jako surowiec dla budownictwa, przemysłu chemicznego i rolnictwa.',
  'lignin.benefits.b4.title': 'Odnawialny produkt uboczny',
  'lignin.benefits.b4.text':
    'Lignina pochodzi z istniejących strumieni przemysłowych, a nie z drewna uprawianego na paliwo, więc nie zwiększa presji na lasy.',

  'lignin.audience.title': 'Dla kogo',
  'lignin.audience.a1': 'Przemysłowe kotłownie i elektrociepłownie szukające większej gęstości energii na tonę',
  'lignin.audience.a2': 'Wytwórnie mas bitumicznych i producenci betonu stosujący ligninę jako modyfikator lub plastyfikator',
  'lignin.audience.a3': 'Zakłady chemiczne i biorafinerie pozyskujące ligninę jako surowiec',
  'lignin.audience.a4': 'Producenci rolni i paszowi wytwarzający sorbenty i polepszacze gleby',
  'lignin.limit.i1': 'Domowe kominki i piece',
  'lignin.limit.i2':
    'Domowe kotły na pellet: popiół {ash} wymaga palnika z mechanicznym czyszczeniem',

  'lignin.specs.title': 'Dane techniczne',
  'lignin.specs.subtitle':
    'Dostarczamy w jednym standardowym formacie — big bag 1000 kg. Do Polski wozimy pełne tiry po 24 t, w magazynie w Loo wydajemy już 1 big bag. Do każdej dostawy dostępny jest pełny certyfikat analizy.',
  'lignin.row.packaging': 'Opakowanie',
  'lignin.row.origin': 'Surowiec',
  'lignin.value.diameter': '8 mm',
  'lignin.value.length': '10–40 mm',
  'lignin.value.packaging': 'Big Bag 1000 kg',
  'lignin.value.calorific': '≥ 5,0 kWh/kg',
  'lignin.value.moisture': '≤ 10 %',
  'lignin.value.ash': '≤ 3 %',
  'lignin.value.density': '≥ 600 kg/m³',
  'lignin.value.origin': 'Lignina drzewna',
  'lignin.specs.note':
    'Wartości są typowe dla tej klasy. Dokładne dane potwierdzane są dla każdej partii w załączonym certyfikacie analizy.',

  'lignin.apps.eyebrow': 'Więcej niż ogrzewanie',
  'lignin.apps.title': 'Alternatywne zastosowania przemysłowe ligniny',
  'lignin.apps.subtitle':
    'Lignina jest materiałem platformowym. Jej fenolowa struktura, zdolność wiązania i hydrofobowość sprawiają, że jest przydatna daleko poza energetyką.',

  'lignin.apps.roads.title': 'Budowa dróg, asfalt i bitum',
  'lignin.apps.roads.lead':
    'Najszybciej rosnące zastosowanie ligniny. Dodawana do bitumu i nawierzchni drogowych częściowo zastępuje lepiszcze naftowe i działa jako przeciwutleniacz.',
  'lignin.apps.roads.i1': 'Zwiększa trwałość i żywotność nawierzchni drogowych',
  'lignin.apps.roads.i2': 'Chroni przed pękaniem i spowalnia starzenie się bitumu',
  'lignin.apps.roads.i3': 'Poprawia odporność na wahania temperatury i naprężenia termiczne',

  'lignin.apps.concrete.title': 'Beton i materiały budowlane',
  'lignin.apps.concrete.i1': 'Lignosulfoniany działają jako plastyfikatory, zwiększając wytrzymałość betonu',
  'lignin.apps.concrete.i2': 'Zmniejszają zapotrzebowanie mieszanki na wodę, zachowując urabialność',
  'lignin.apps.concrete.i3': 'Stosowane jako spoiwo w produkcji płyt i kompozytów',

  'lignin.apps.agri.title': 'Rolnictwo i hodowla zwierząt',
  'lignin.apps.agri.i1': 'Enterosorbenty dla zwierząt — wiążą i usuwają mikotoksyny z paszy',
  'lignin.apps.agri.i2': 'Nawozy i polepszacze gleby — poprawiają strukturę, napowietrzenie i retencję wody',
  'lignin.apps.agri.i3': 'Agrochemia — dyspergator w formulacjach pestycydów',

  'lignin.apps.chem.title': 'Przemysł chemiczny',
  'lignin.apps.chem.i1': 'Produkcja waniliny',
  'lignin.apps.chem.i2': 'Tworzywa sztuczne i żywice, zastępujące toksyczny fenol',
  'lignin.apps.chem.i3': 'Prekursor włókna węglowego',
  'lignin.apps.chem.i4': 'Węgiel aktywny',

  'lignin.apps.oil.title': 'Wydobycie ropy i metalurgia',
  'lignin.apps.oil.i1': 'Dodatek do płuczek wiertniczych',
  'lignin.apps.oil.i2': 'Spoiwo w masach formierskich w odlewnictwie',

  'lignin.apps.eco.title': 'Ekologia i usuwanie skażeń',
  'lignin.apps.eco.i1':
    'Usuwanie wycieków ropy — lignina działa jako sorbent hydrofobowy, wiążąc węglowodory na wodzie i w glebie',

  'lignin.faq.eyebrow': 'FAQ',
  'lignin.faq.title': 'Najczęściej zadawane pytania o pellet ligninowy',
  'lignin.faq.q1': 'Czym jest pellet ligninowy?',
  'lignin.faq.a1':
    'Pellet ligninowy to pellet o średnicy 8 mm sprasowany z ligniny — naturalnego polimeru, który spaja włókna drewna i nadaje mu sztywność. Lignina jest pozyskiwana jako produkt uboczny przemysłu celulozowego i biorafinerii i zawiera więcej energii w kilogramie niż otaczająca ją celuloza.',
  'lignin.faq.q2': 'Czym pellet ligninowy różni się od zwykłego pelletu drzewnego?',
  'lignin.faq.a2':
    'Wartość opałowa pelletu ligninowego wynosi {calorific}, a pelletu drzewnego ENplus A1 {pelletCalorific}, więc każda tona daje więcej ciepła. Zawartość popiołu jest natomiast wyższa: {ash} w pellecie ligninowym wobec {pelletAsh} w pellecie drzewnym. Pellet ligninowy dostarczamy wyłącznie w big bagach 1000 kg i służy on nie tylko jako paliwo, ale też jako surowiec przemysłowy.',
  'lignin.faq.q3': 'Dla kogo jest pellet ligninowy?',
  'lignin.faq.a3':
    'Przede wszystkim dla przemysłowych kotłowni i elektrociepłowni, które szukają większej gęstości energii na tonę. Jako surowiec ligninę wykorzystują też wytwórnie mas bitumicznych, producenci betonu, zakłady chemiczne i biorafinerie oraz producenci rolni i paszowi.',
  'lignin.faq.q4': 'Do czego oprócz ogrzewania wykorzystuje się ligninę?',
  'lignin.faq.a4':
    'Dodawana do bitumu i asfaltu lignina wydłuża żywotność nawierzchni drogowych i spowalnia starzenie się bitumu. Lignosulfoniany działają w betonie jako plastyfikatory. Z ligniny wytwarza się także enterosorbenty dla zwierząt, polepszacze gleby, wanilinę, żywice, włókno węglowe i węgiel aktywny; stosuje się ją również w płuczkach wiertniczych, masach formierskich i przy usuwaniu wycieków ropy.',
  'lignin.faq.q5': 'Jak dostarczany jest pellet ligninowy?',
  'lignin.faq.a5':
    'Pellet ligninowy dostarczamy w big bagach 1000 kg z uchwytami do podnoszenia, które przenosi się wózkiem widłowym lub ładowarką teleskopową. Do Polski jadą pełne tiry po {min} t, z dostawą pod wskazany adres w dowolnym regionie kraju. Pojedyncze big bagi można odebrać w magazynie w Loo pod Tallinnem.',
  'lignin.faq.q6': 'Ile kosztuje pellet ligninowy?',
  'lignin.faq.a6':
    'Pellet ligninowy kosztuje {price} {perTon}; to cena detaliczna od 1 big baga. {vatNote} Od {min} ton (pełna ciężarówka) przygotujemy ofertę hurtową. Aby otrzymać dokładną wycenę, podaj potrzebną ilość i adres dostawy.',
  'lignin.faq.q7': 'Czy do dostawy dołączany jest certyfikat analizy?',
  'lignin.faq.a7':
    'Tak. Wartości w tabeli danych technicznych są typowe dla tej klasy; dokładne dane dla każdej partii potwierdza dołączony do niej certyfikat analizy.',


  // --- Peat briquettes landing page ----------------------------------------
  'nav.peat': 'Brykiet torfowy',

  'peat.meta.title': 'Brykiet torfowy — dostępny od ręki w Estonii | KR Wood',
  'peat.meta.description':
    'Brykiet torfowy do domu i przemysłu: długie, równe spalanie, ok. 4,2 kWh/kg, niska zawartość siarki. Dostępny od ręki w Estonii, 1000 kg na palecie.',

  'peat.hero.title': 'Brykiet torfowy',
  'peat.hero.titleAccent': 'Długie, równe ciepło dla domu i przemysłu',
  'peat.answer.text':
    'KR-Wood OÜ sprzedaje prasowany brykiet torfowy w cenie {price} za tonę (w tym {vat}% estońskiego VAT), na palecie {peatPalletKg} kg ({packs}). Wartość opałowa wynosi {calorific}, a po przymknięciu powietrza brykiet tli się {burn}. Można go odebrać w magazynie w Loo ({street}, przy granicy Tallinna) lub zamówić z dostawą w Estonii od 1 palety; do Polski jadą pełne ciężarówki od {min} ton.',

  'peat.row.form': 'Postać',
  'peat.row.burn': 'Czas palenia',
  'peat.row.availability': 'Dostępność',
  'peat.row.pallet': 'Paleta',
  'peat.row.equiv': 'Energia 1 tony',
  'peat.value.material': 'Torf frezowy',
  'peat.value.form': 'Prasowany brykiet bez lepiszczy',
  'peat.value.calorific': '≈ 4,2 kWh/kg',
  'peat.value.moisture': '≤ 20 %',
  'peat.value.burn': 'do ~8 h',
  'peat.value.woodCalorific': '≈ 4,6 kWh/kg',
  'peat.value.packaging': '96 opakowań, łącznie 1000 kg',
  'peat.value.palletWeight': '1000 kg',
  'peat.fact.pallet': '96 opakowań na palecie',
  'peat.value.gas': '9,3 kWh/m³',
  'peat.value.equiv': '450–500 m³',

  'peat.equiv.eyebrow': 'Wartość energetyczna',
  'peat.equiv.from': '1 tona brykietu torfowego',
  'peat.equiv.to': 'gazu ziemnego',
  'peat.equiv.note':
    'Według wartości opałowej: brykiet torfowy {calorific} (wilgotność {moisture}), gaz ziemny {gas}. Suchszy brykiet zbliża się do górnej granicy.',

  'peat.about.eyebrow': 'Opis produktu',
  'peat.about.title': 'Czym jest brykiet torfowy i jak się pali?',
  'peat.about.lead':
    'Brykiet torfowy to paliwo stałe z torfu frezowego: torf suszy się do niskiej wilgotności i prasuje pod wysokim ciśnieniem, bez kleju i innych lepiszczy. Po rozpaleniu najpierw pali się krótkim płomieniem, a potem tli się godzinami, oddając równe ciepło.',
  'peat.about.made.title': 'Jak powstaje',
  'peat.about.made.text':
    'Torf to częściowo rozłożona materia roślinna, która gromadziła się w torfowiskach przez tysiące lat. Do produkcji brykietów wierzchnią warstwę osuszonego torfowiska frezuje się na drobną kruszonkę, suszy najpierw na polu, a potem w zakładzie, i prasuje w brykiety. Pod wpływem ciśnienia i temperatury naturalne związki zawarte w samym torfie wiążą cząstki ze sobą, więc brykiet trzyma się bez dodatków. Jest przy tym znacznie gęstszy niż luźny torf czy drewno opałowe — w każdym worku i w każdym metrze sześciennym składziku mieści się więcej energii.',
  'peat.about.burn.title': 'Jak się pali',
  'peat.about.burn.text':
    'Rozpalony brykiet najpierw uwalnia gazy lotne i pali się krótkim, jasnym płomieniem. Gdy się wypalą, powstaje warstwa żaru, która spala się powoli od zewnątrz do środka — to długa faza, w której piec lub kocioł nagrzewa się równomiernie. Ponieważ brykiet jest zwarty i jednolity, długo zachowuje kształt, a moc grzewcza pozostaje stabilna. Jeśli po opadnięciu płomieni przymkniesz dopływ powietrza, pełne palenisko tli się przez kilka godzin — według producentów nawet do około 8 godzin, zależnie od pieca i ciągu.',
  'peat.about.use.title': 'Jak nim palić',
  'peat.about.use.text':
    'Rozpal ogień drobnym drewnem lub kilkoma polanami i dokładaj brykiety, gdy w palenisku jest już żar. Układaj je luźno, żeby docierało do nich powietrze, a gdy płomienie opadną, częściowo przymknij przepustnicę — mniej powietrza to dłuższe palenie. Brykiet torfowy nadaje się do pieców, kuchni węglowych, zamkniętych wkładów kominkowych i kotłów na paliwo stałe przeznaczonych do drewna lub węgla; nie nadaje się do palników na pellet.',

  'peat.benefits.title': 'Zalety brykietu torfowego',
  'peat.benefits.b1.title': 'Długi czas palenia',
  'peat.benefits.b1.text':
    'Jeden załadunek tli się godzinami (według producentów nawet do około 8 godzin), więc piec można załadować wieczorem, a w domu jest ciepło do rana.',
  'peat.benefits.b2.title': 'Bez ostrego zapachu węgla',
  'peat.benefits.b2.text':
    'W odróżnieniu od węgla brykiet torfowy pali się bez ciężkiego, gryzącego zapachu dymu.',
  'peat.benefits.b3.title': 'Niska zawartość siarki',
  'peat.benefits.b3.text':
    'Torf zawiera znacznie mniej siarki niż większość gatunków węgla. Mniej siarki to mniej korozyjnych osadów — kocioł, piec i komin dłużej pozostają w dobrym stanie.',
  'peat.benefits.b4.title': 'Popiół do ogrodu',
  'peat.benefits.b4.text':
    'Popiół jest bogaty w minerały i ma odczyn zasadowy. Po wystygnięciu można go rozsypywać cienką warstwą na grządkach i trawniku jako nawóz i środek poprawiający glebę — o ile razem z brykietem nie spalano niczego innego.',
  'peat.benefits.b5.title': 'Dużo ciepła w małej objętości',
  'peat.benefits.b5.text':
    'Tona brykietu torfowego daje mniej więcej tyle ciepła co {equiv} gazu ziemnego, a przy tej samej ilości ciepła zwarte brykiety zajmują mniej miejsca w składziku niż drewno opałowe.',

  'peat.uses.eyebrow': 'Zastosowanie',
  'peat.uses.title': 'Gdzie stosować brykiet torfowy',
  'peat.uses.subtitle':
    'Wszędzie tam, gdzie palenisko jest przeznaczone do drewna lub węgla — od domu jednorodzinnego po przemysłową kotłownię.',
  'peat.uses.home.title': 'Gospodarstwa domowe',
  'peat.uses.home.lead':
    'Świetne paliwo do domów i domków letniskowych, szczególnie na noc, gdy liczy się długie i równe spalanie, a nie szybki płomień.',
  'peat.uses.home.i1': 'Piece i kuchnie węglowe',
  'peat.uses.home.i2': 'Zamknięte wkłady kominkowe',
  'peat.uses.home.i3': 'Kotły na paliwo stałe',
  'peat.uses.industry.title': 'Przemysł i duzi odbiorcy',
  'peat.uses.industry.lead': 'Popularne paliwo stałe w firmach z własną kotłownią:',
  'peat.uses.industry.i1': 'Fermy drobiu',
  'peat.uses.industry.i2': 'Szklarnie',
  'peat.uses.industry.i3': 'Cegielnie i cementownie',
  'peat.uses.industry.i4': 'Mleczarnie i zakłady konserwowe',
  'peat.uses.industry.i5': 'Baseny i kompleksy rekreacyjne',
  'peat.uses.industry.i6': 'Kotłownie przemysłowe i komunalne',
  'peat.uses.industry.i7': 'Elektrociepłownie',
  'peat.limit.i1':
    'Automatyczne palniki pelletowe i kominki na pellet: potrzebują pelletu 6 lub 8 mm',

  'peat.specs.title': 'Dane techniczne',
  'peat.specs.subtitle':
    'Typowe wartości dla brykietu torfowego. Wraz z ofertą poproś o dane bieżącej partii.',
  'peat.specs.note':
    'Wartość opałowa i wilgotność to wartości referencyjne dla brykietu torfowego z estońskiej metodyki obliczania charakterystyki energetycznej budynków. Czas palenia zależy od pieca i ciągu.',

  'peat.ash.eyebrow': 'Po spaleniu',
  'peat.ash.title': 'Co zrobić z popiołem?',
  'peat.ash.lead':
    'Brykiet torfowy zostawia więcej popiołu niż brykiet drzewny, więc warto mieć na niego plan. Wystygnięty popiół jest bogaty w wapń i silnie zasadowy: w ogrodzie działa przede wszystkim jak wapno, a stosowany z umiarem — także jak nawóz.',
  'peat.ash.s1.title': 'Pozwól mu bezpiecznie wystygnąć',
  'peat.ash.s1.text':
    'Zbieraj popiół do metalowego pojemnika z pokrywą i wynoś go na zewnątrz, na niepalne podłoże, z dala od ścian i drewna opałowego. Popiół może być gorący jeszcze przez kilka dni — dopóki całkiem nie wystygnie, nie wsypuj go do plastikowego kosza, worka na śmieci ani do papieru.',
  'peat.ash.s2.title': 'Wykorzystaj w ogrodzie',
  'peat.ash.s2.text':
    'Rozsypuj wystygnięty popiół cienką warstwą na kwaśnej glebie — na trawniku, pod drzewami owocowymi, na grządkach z kapustą i na rabatach — albo dodawaj go cienkimi warstwami do kompostu. Najlepsza pora to wiosna. Do czasu użycia przechowuj popiół w suchym miejscu: deszcz wypłukuje z niego składniki. Popiół jest żrący, więc używaj rękawic i nie rozsypuj go na wietrze.',
  'peat.ash.s3.title': 'Gdzie go nie stosować',
  'peat.ash.s3.text':
    'Nie pod rośliny lubiące kwaśną glebę (borówki, żurawiny, różaneczniki, wrzosy), nie na grządkę ziemniaków przed sadzeniem — sprzyja to parchowi — i nie na glebę, której pH wynosi już 7 lub więcej. Nie mieszaj popiołu ze świeżym obornikiem ani z nawozami azotowymi i nie używaj go wcale, jeśli w palenisku spalano węgiel, malowane drewno, plastik lub kolorowy papier.',
  'peat.ash.s4.title': 'Co zostanie',
  'peat.ash.s4.text':
    'Zimą zimny popiół sprawdza się też jako posypka na oblodzone ścieżki. To, czego nie wykorzystasz, wyrzuć zgodnie z zasadami gospodarki odpadami w twojej gminie.',
  'peat.ash.table.title': 'Skład popiołu',
  'peat.ash.table.lead':
    'Analiza laboratoryjna producenta dla popiołu ze spalonego brykietu torfowego. Wyróżniają się wapń ({calcium}) i wysokie pH ({ph}); potasu i azotu jest niewiele.',
  'peat.ash.table.note': 'Wartości podaje producent; mogą się różnić w zależności od partii.',
  'peat.ash.row.ash': 'Zawartość popiołu',
  'peat.ash.row.organic': 'Substancja organiczna',
  'peat.ash.row.carbon': 'Węgiel ogółem (C)',
  'peat.ash.row.nitrogen': 'Azot ogółem (N)',
  'peat.ash.row.phosphorus': 'Fosfor ogółem (P₂O₅)',
  'peat.ash.row.potassium': 'Potas ogółem (K₂O)',
  'peat.ash.row.calcium': 'Wapń (Ca)',
  'peat.ash.row.magnesium': 'Magnez (Mg)',
  'peat.ash.row.copper': 'Miedź (Cu)',
  'peat.ash.row.zinc': 'Cynk (Zn)',
  'peat.ash.row.cobalt': 'Kobalt (Co)',
  'peat.ash.row.nickel': 'Nikiel (Ni)',
  'peat.ash.row.manganese': 'Mangan (Mn)',
  'peat.ash.row.ph': 'pH',

  'peat.faq.eyebrow': 'FAQ',
  'peat.faq.title': 'Najczęściej zadawane pytania o brykiet torfowy',
  'peat.faq.q1': 'Czym jest brykiet torfowy?',
  'peat.faq.a1':
    'Brykiet torfowy to paliwo stałe z torfu frezowego, wysuszonego i sprasowanego pod wysokim ciśnieniem w zwarte brykiety bez lepiszczy. Jego wartość opałowa wynosi {calorific}, a tona brykietu daje mniej więcej tyle ciepła co {equiv} gazu ziemnego.',
  'peat.faq.q2': 'Jak długo pali się brykiet torfowy?',
  'peat.faq.a2':
    'Jeśli po rozpaleniu przymkniesz dopływ powietrza, pełne palenisko tli się przez kilka godzin — według producentów {burn}. Rzeczywisty czas zależy od pieca, ciągu i stopnia wypełnienia paleniska.',
  'peat.faq.q3': 'Czy brykiet torfowy można spalać w kotle na pellet?',
  'peat.faq.a3':
    'Nie. Palnik pelletowy podaje paliwo automatycznie i wymaga granulatu o określonej wielkości. Brykiet torfowy jest przeznaczony do ręcznie ładowanych pieców, kuchni węglowych, zamkniętych wkładów kominkowych i kotłów na paliwo stałe. Do kotła na pellet wybierz nasz pellet drzewny ENplus A1.',
  'peat.faq.q4': 'Brykiet torfowy czy brykiet drzewny — co wybrać?',
  'peat.faq.a4':
    'Oba nadają się do ręcznie ładowanych pieców i kotłów na paliwo stałe. Brykiet drzewny daje nieco więcej ciepła z kilograma ({woodCalorific} wobec {calorific} dla torfowego), pali się goręcej i szybciej, żywszym płomieniem, i zostawia mało popiołu. Brykiet torfowy tli się dłużej i równiej, dlatego lepiej sprawdza się na noc, ale popiołu zostaje z niego wyraźnie więcej. Wiele osób łączy oba: drzewny, by szybko nagrzać dom, torfowy, by utrzymać ciepło przez wiele godzin.',
  'peat.faq.q5': 'Ile kosztuje brykiet torfowy?',
  'peat.faq.a5':
    'Brykiet torfowy kosztuje {price} {perTon} (jedna paleta: {packaging}); to cena detaliczna od 1 palety. {vatNote} Od {min} ton (pełna ciężarówka) przygotujemy ofertę hurtową. Brykiet jest dostępny od ręki: można go odebrać w Loo lub zamówić z dostawą.',
  'peat.faq.q6': 'Czy popiół z brykietu torfowego można stosować w ogrodzie?',
  'peat.faq.a6':
    'Tak, z umiarem. Popiół jest bogaty w wapń ({calcium}) i silnie zasadowy (pH {ph}), więc w ogrodzie działa przede wszystkim jak wapno; potasu i azotu zawiera niewiele. Rozsypuj zimny popiół cienką warstwą na kwaśnej glebie, ale nie pod rośliny lubiące kwaśne podłoże i nie na grządki ziemniaków. Popiołu jest więcej niż z brykietu drzewnego, więc popielnik trzeba częściej opróżniać.',
  'peat.faq.q7': 'Jak przechowywać brykiet torfowy?',
  'peat.faq.a7':
    'W suchym miejscu, pod dachem i nie bezpośrednio na ziemi — na palecie lub regale w szopie albo w kotłowni. Brykiet, który nasiąknie wilgocią, daje mniej ciepła i może się kruszyć.',

  'peat.faq.q8': 'Jak pakowany jest brykiet torfowy?',
  'peat.faq.a8':
    'Brykiet torfowy dostarczamy w opakowaniach na paletach: jedna paleta to {packaging}. Aby otrzymać ofertę, podaj potrzebną ilość i adres dostawy.',



  // Peat briquette card in the home page's product grid (02.12.2026).
  'specs.peat.desc':
    'Do pieców i kotłów na paliwo stałe: suszony torf prasowany pod wysokim ciśnieniem, spalający się długo i równo przez całą noc.',
  'specs.peat.badge': 'Długo trwałe ciepło',
  // Pre-fills the contact form's message when a product card's button is used.
  'contact.quote.prefill': 'Proszę o wycenę: {product}.',
  'calc.eyebrow': 'Kalkulator zamówienia',
  'calc.title': 'Oblicz swoje zamówienie',
  'calc.subtitle':
    'Wybierz paliwo, opakowanie i ilość — od razu zobaczysz masę całkowitą, liczbę opakowań i przybliżoną energię cieplną.',
  'calc.fuel': 'Paliwo',
  'calc.quantity': 'Ilość (palety / Big Bag)',
  'calc.less': 'Mniej',
  'calc.more': 'Więcej',
  'calc.result.title': 'Twoje zamówienie',
  'calc.result.weight': 'Masa całkowita',
  'calc.result.packs': 'Opakowań',
  'calc.result.energy': 'Energia cieplna',
  'calc.result.energyNote': 'Orientacyjnie, według wartości opałowej',
  'calc.truck': 'Pełny samochód (24 t)',
  'calc.unit.bags': '{n} worków',
  'calc.unit.bigbags': '{n} Big Bag',
  'calc.unit.packs': '{n} opakowań',
  'calc.cta': 'Poproś o ofertę na tę ilość',
  'calc.summary': '{quantity} {format}: łącznie {weight} kg ({packs}).',
  'calc.noscript': 'Kalkulator wymaga JavaScriptu. Napisz do nas — przygotujemy ofertę.',
};

/* -------------------------------------------------------------------------- */
/* Italian — /it/                                                             */
/* -------------------------------------------------------------------------- */

// Informal "tu" throughout, as is standard for Italian B2B and retail sites.
// Typographic apostrophes (’) keep the single-quoted strings unescaped.
const it: Dictionary = {
  'meta.title': 'Pellet di legno ENplus A1 da 6 e 8 mm | KR Wood Estonia',
  'meta.description':
    'Pellet di legno certificato ENplus A1 da 6 mm e 8 mm. Alto potere calorifico, basso contenuto di ceneri, 100% conifera naturale. Consegna in Italia.',
  'meta.ogAlt': 'Pellet di legno premium KR Wood',

  'a11y.skipToContent': 'Vai al contenuto principale',
  'a11y.openMenu': 'Apri il menu',
  'a11y.closeMenu': 'Chiudi il menu',
  'a11y.chooseLanguage': 'Scegli la lingua',
  'a11y.backToTop': 'Torna su',
  'a11y.homepage': 'KR Wood — home page',

  // --- Shared labels and units ---------------------------------------------
  'breadcrumb.home': 'Home',
  'answer.title': 'In breve',
  'unit.mm': 'mm',
  'unit.kg': 'kg',
  'unit.t': 't',
  'unit.kwh': 'kWh',
  'unit.mgkg': 'mg/kg',

  'nav.features': 'Vantaggi',
  'nav.specs': 'Prodotti',
  'nav.packaging': 'Confezioni',
  'nav.contact': 'Contatti',
  'nav.cta': 'Richiedi preventivo',

  'hero.badge': 'Certificato ENplus® A1',
  'hero.title': 'Pellet di legno premium',
  'hero.titleAccent': 'Per il calore della tua casa',
  'hero.subtitle':
    '100% legno di conifera naturale, senza colle né additivi chimici. Alto potere calorifico e poche ceneri. Vendiamo al dettaglio da 1 bancale nel magazzino di Loo, alle porte di Tallinn, e all’ingrosso a carico completo da {min} tonnellate, con consegna in Italia.',
  'hero.ctaPrimary': 'Ordina ora',
  'hero.ctaSecondary': 'Scopri i prodotti',
  'hero.ctaB2b': 'Ingrosso per aziende',
  'hero.trustCertified': 'certificato',
  'hero.stat1Value': '4,9+',
  'hero.stat1Unit': 'kWh/kg',
  'hero.stat1Label': 'Potere calorifico',
  'hero.stat2Value': '< 0,5',
  'hero.stat2Unit': '%',
  'hero.stat2Label': 'Ceneri',
  'hero.stat3Value': '< 8',
  'hero.stat3Unit': '%',
  'hero.stat3Label': 'Umidità',

  'features.eyebrow': 'Perché KR Wood',
  'features.title': 'Calore pulito su cui puoi contare',
  'features.subtitle':
    'Il nostro pellet nasce da segatura fresca di conifera, pressata senza leganti aggiunti. Ogni lotto è sottoposto a controllo qualità, perché la tua stufa o caldaia funzioni senza intoppi per tutta la stagione di riscaldamento.',
  'features.heat.title': 'Alto potere calorifico',
  'features.heat.text':
    'Oltre 4,9 kWh/kg: più calore da ogni sacco e consumi sensibilmente più bassi per tutta la stagione.',
  'features.ash.title': 'Basso contenuto di ceneri',
  'features.ash.text':
    'Meno dello 0,5% di ceneri: stufa, caldaia e canna fumaria restano pulite, con manutenzione e rimozione della cenere ridotte al minimo.',
  'features.eco.title': '100% ecologico',
  'features.eco.text':
    'Solo legno puro: niente colle, coloranti o additivi chimici. Un combustibile neutro in termini di CO₂ e completamente rinnovabile.',
  'features.quality.title': 'Qualità ENplus® A1',
  'features.quality.text':
    'Ogni lotto rispetta i rigorosi requisiti dello standard europeo: diametro uniforme, alta densità e un contenuto minimo di polveri.',

  'specs.eyebrow': 'Prodotti',
  'specs.title': 'Pellet e caratteristiche tecniche',
  'specs.subtitle':
    'Pellet di legno ENplus A1 in due diametri, 6 mm e 8 mm, e pellet di lignina da 8 mm per uso industriale. Scegli il prodotto adatto alla tua stufa o caldaia e al tuo impiego.',
  'specs.d6.title': 'Pellet 6 mm',
  'specs.d6.desc': 'La scelta universale per caldaie domestiche, stufe a pellet e piccoli impianti.',
  'specs.d6.badge': 'Il più richiesto',
  'nav.pellet6': 'Pellet 6 mm',
  'nav.pellet8': 'Pellet 8 mm',
  'category.woodPellets': 'Pellet di legno',
  'specs.more': 'Scopri i dettagli',
  'pellet6.meta.title': 'Pellet di legno 6 mm ENplus A1 | KR Wood Estonia',
  'pellet6.meta.description':
    'Pellet di legno 6 mm ENplus A1 per caldaie domestiche, stufe a pellet e piccoli impianti. ≥ 4,9 kWh/kg, ceneri ≤ 0,5 %. Consegna in Italia o ritiro a Loo.',
  'pellet6.hero.title': 'Pellet 6 mm',
  'pellet6.hero.titleAccent': 'Per caldaie domestiche e stufe a pellet',
  'pellet6.answer.text':
    'KR-Wood OÜ vende pellet di legno certificato ENplus® A1 da 6 mm a {price} a tonnellata (IVA estone {vat}% inclusa): in sacchi da {bagKg} kg su bancale ({bags}, {palletKg} kg) o in big bag da {bigBagKg} kg. Potere calorifico {calorific}, ceneri {ash}. In Italia consegniamo a carico completo da {min} tonnellate; in Estonia da 1 bancale, anche con ritiro nel magazzino di Loo ({street}, al confine di Tallinn).',
  'pellet6.overview.eyebrow': 'Il prodotto',
  'pellet6.overview.title': 'Pellet da 6 mm di qualità ENplus A1',
  'pellet6.overview.p1':
    'Il nostro pellet da 6 mm è prodotto con segatura fresca di conifera (pino, abete rosso), senza colle, leganti o additivi chimici. Rispetta la classe ENplus A1, il livello più alto della certificazione europea di qualità per il pellet di legno.',
  'pellet6.overview.p2':
    'Il diametro da 6 mm è la scelta universale per caldaie domestiche, stufe a pellet e piccoli impianti. Nel dubbio, verifica il diametro consigliato dal produttore della tua stufa o caldaia.',
  'pellet6.benefits.title': 'Perché scegliere il pellet da 6 mm',
  'pellet6.specs.title': 'Specifiche del pellet da 6 mm',
  'pellet6.specs.subtitle': 'Valori della classe ENplus A1, confezioni e prezzo a tonnellata.',
  'pellet6.fit.title': 'Dove usare il pellet da 6 mm',
  'pellet6.fit.i1': 'Caldaie a pellet domestiche',
  'pellet6.fit.i2': 'Stufe a pellet',
  'pellet6.fit.i3': 'Bruciatori automatici a pellet',
  'pellet6.fit.i4': 'Impianti di riscaldamento di case private',
  'pellet6.limit.i1': 'Caldaie per cui il produttore prevede il pellet da 8 mm',
  'pellet6.compare.title': 'Pellet da 6 mm o da 8 mm?',
  'pellet6.compare.lead':
    'Hanno la stessa qualità ENplus A1: stesso potere calorifico, stesse ceneri e stessa umidità. Cambiano il diametro e l’impiego.',
  'pellet6.compare.use': 'Ideale per',
  'pellet6.compare.price': 'Prezzo a tonnellata',
  'pellet6.compare.grade': 'Classe di qualità',
  'pellet6.compare.link': 'Vedi il pellet da 8 mm',
  'pellet6.faq.eyebrow': 'FAQ',
  'pellet6.faq.title': 'Pellet da 6 mm: domande frequenti',
  'pellet6.faq.q1': 'Per quali caldaie e stufe è il pellet da 6 mm?',
  'pellet6.faq.a1':
    'Il diametro da 6 mm è la scelta universale per caldaie domestiche, stufe a pellet e piccoli impianti. Il diametro giusto lo stabilisce il produttore dell’apparecchio: prima dell’acquisto controlla nel manuale quale pellet consiglia.',
  'pellet6.faq.q2': 'Quanto costa il pellet da 6 mm?',
  'pellet6.faq.a2':
    'Il pellet ENplus A1 da 6 mm costa {price} {perTon}: è il prezzo al dettaglio da 1 bancale o big bag. {vatNote} Un bancale di sacchi da {bagKg} kg ({palletKg} kg) costa {palletPrice}, un big bag da {bigBagKg} kg {bigBagPrice}. Da {min} tonnellate (carico completo) prepariamo un’offerta all’ingrosso.',
  'pellet6.faq.q3': 'Che differenza c’è tra pellet da 6 mm e da 8 mm?',
  'pellet6.faq.a3':
    'La qualità è la stessa: ENplus A1, potere calorifico {calorific}, ceneri {ash} e umidità {moisture}. Cambia il diametro: il 6 mm è adatto a caldaie domestiche, stufe a pellet e piccoli impianti, l’8 mm a grandi centrali termiche, bruciatori industriali e consumi elevati.',
  'pellet6.faq.q4': 'In quali confezioni è disponibile il pellet da 6 mm?',
  'pellet6.faq.a4':
    'Sacchi da 15 kg su bancale (65 sacchi, 975 kg per bancale, cellofanati e protetti dalle intemperie) oppure big bag da 1000 kg con maniglie di sollevamento e scarico dal fondo. I sacchi sono ideali per l’uso domestico, il big bag è la soluzione più conveniente per stoccare grandi quantità.',
  'pellet6.faq.q5': 'Dove consegnate il pellet da 6 mm?',
  'pellet6.faq.a5':
    'In Italia e in qualsiasi altro paese consegniamo in container e a carico completo (24 t). In Estonia, Tallinn e contea di Harju comprese, consegniamo con scarico da 1 bancale. Il ritiro è possibile nel magazzino di Loo ({street}), a 3 minuti d’auto dal confine di Tallinn.',
  'pellet6.faq.q6': 'Il pellet contiene additivi?',
  'pellet6.faq.a6':
    'No. Il pellet è prodotto con segatura fresca di conifera (pino, abete rosso), senza colle, leganti o additivi chimici: un combustibile naturale al 100% e rinnovabile.',

  // --- 8 mm pellets page (shares the 6 mm page’s component) -----------------
  'pellet8.meta.title': 'Pellet di legno 8 mm ENplus A1 per centrali | KR Wood',
  'pellet8.meta.description':
    'Pellet di legno 8 mm ENplus A1 per caldaie e centrali termiche: {calorific}, ceneri {ash}. Sacchi da {bagKg} kg o big bag. Consegna in Italia a carico completo.',
  'pellet8.hero.title': 'Pellet 8 mm',
  'pellet8.hero.titleAccent': 'Per caldaie potenti e centrali termiche',
  'pellet8.answer.text':
    'KR-Wood OÜ fornisce pellet di legno da 8 mm ENplus® A1 a {price} a tonnellata (IVA estone {vat}% inclusa): in sacchi da {bagKg} kg su bancale ({palletKg} kg) o in big bag da {bigBagKg} kg. Il pellet, 100% legno di conifera, ha un potere calorifico di {calorific} e ceneri {ash}. In Italia consegniamo a carico completo da {min} tonnellate; dal magazzino di Loo ({street}, al confine di Tallinn) vendiamo da 1 bancale.',
  'pellet8.overview.title': 'Pellet da 8 mm di qualità ENplus A1',
  'pellet8.overview.p1':
    'È lo stesso legno in un formato più grande: segatura fresca di conifera (pino, abete rosso) pressata senza colle, leganti o additivi chimici. La classe è ENplus A1, il livello più alto della certificazione europea per il pellet di legno.',
  'pellet8.overview.p2':
    'Il pellet più grosso serve agli impianti con coclea e bruciatore progettati per questo diametro: caldaie potenti, centrali termiche modulari e bruciatori industriali. Prima dell’acquisto controlla la scheda del bruciatore: riporta il diametro ammesso.',
  'pellet8.benefits.title': 'Perché le centrali termiche scelgono l’8 mm',
  'pellet8.benefits.b1.title': 'Lo stesso calore del 6 mm',
  'pellet8.benefits.b1.text':
    'Potere calorifico {calorific}. Il diametro non lo cambia, quindi i consumi non vanno ricalcolati.',
  'pellet8.benefits.b2.title': 'Meno fermi per la pulizia',
  'pellet8.benefits.b2.text':
    'Ceneri {ash}: bruciatore e scambiatore restano puliti più a lungo e c’è poca cenere da smaltire.',
  'pellet8.benefits.b3.title': 'Facile da caricare in grandi quantità',
  'pellet8.benefits.b3.text':
    'Il big bag da {bigBagKg} kg si solleva dalle maniglie con il carrello elevatore e si svuota dal fondo direttamente nella tramoggia.',
  'pellet8.benefits.b4.title': 'Alimentazione regolare',
  'pellet8.benefits.b4.text':
    'ENplus A1 significa diametro uniforme, alta densità e poche polveri: la coclea alimenta il bruciatore senza strappi.',
  'pellet8.specs.title': 'Specifiche del pellet da 8 mm',
  'pellet8.fit.title': 'Dove usare il pellet da 8 mm',
  'pellet8.fit.i1': 'Caldaie a pellet potenti, domestiche e commerciali',
  'pellet8.fit.i2': 'Centrali termiche modulari',
  'pellet8.fit.i3': 'Centrali termiche industriali con bruciatori per pellet da 8 mm',
  'pellet8.limit.i1': 'Stufe a pellet e bruciatori progettati per il 6 mm',
  'pellet8.compare.title': 'Pellet da 8 mm o da 6 mm?',
  'pellet8.compare.lead':
    'Potere calorifico, ceneri e umidità sono gli stessi. Decide l’impianto: la misura della coclea e il diametro ammesso dalla scheda del bruciatore.',
  'pellet8.compare.link': 'Vedi il pellet da 6 mm',
  'pellet8.faq.title': 'Pellet da 8 mm: domande frequenti',
  'pellet8.faq.q1': 'In cosa si distingue il pellet da 8 mm da quello da 6 mm?',
  'pellet8.faq.a1':
    'Solo nel diametro. Entrambi sono di classe ENplus A1: potere calorifico {calorific}, ceneri {ash}, umidità {moisture}. L’8 mm è per caldaie potenti e centrali termiche, il 6 mm per caldaie domestiche e stufe a pellet.',
  'pellet8.faq.q2': 'Quanto costa il pellet da 8 mm e in quali confezioni si trova?',
  'pellet8.faq.a2':
    'Il pellet da 8 mm costa {price} {perTon}: è il prezzo al dettaglio da 1 bancale o big bag. {vatNote} Un bancale di sacchi da {bagKg} kg ({bags}, {palletKg} kg) costa {palletPrice}, un big bag da {bigBagKg} kg {bigBagPrice}.',
  'pellet8.faq.q3': 'Come si riceve il pellet da 8 mm: consegna o ritiro?',
  'pellet8.faq.a3':
    'In Italia consegniamo a carico completo da {min} tonnellate all’indirizzo indicato. Quantità minori si ritirano nel magazzino di Loo ({street}, al confine di Tallinn), {hours}, oppure si ricevono in Estonia.',
  'pellet8.faq.q4': 'Vendete il pellet da 8 mm all’ingrosso?',
  'pellet8.faq.a4':
    'Sì, a carico completo da {min} tonnellate: in Estonia, nei Paesi baltici e nel resto dell’UE, con certificato di qualità per ogni lotto. Il prezzo all’ingrosso è su richiesta.',
  'pellet8.faq.q5': 'Come capisco se la mia caldaia richiede l’8 mm?',
  'pellet8.faq.a5':
    'Guarda la scheda della caldaia o del bruciatore: il produttore vi indica il diametro ammesso. Se è 6 mm, l’8 mm non va bene, perché la coclea può bloccarsi. Se la scheda manca, chiedi al produttore o al rivenditore della caldaia.',
  'specs.d8.title': 'Pellet 8 mm',
  'specs.d8.desc': 'Ideale per grandi centrali termiche, bruciatori industriali e consumi elevati.',
  'specs.d8.badge': 'Industriale',
  'specs.lignin.title': 'Pellet di lignina 8 mm',
  'specs.lignin.desc':
    'La lignina è il polimero naturale che conferisce resistenza al legno, nonché una delle frazioni più energetiche della biomassa. Pressata in pellet da 8 mm e fornita in big bag da 1000 kg, sviluppa più calore del normale pellet di legno e trova impiego in numerosi settori industriali.',
  'specs.lignin.badge': 'Combustibile ad alta resa e materia prima',
  'specs.table.param': 'Parametro',
  'specs.table.value': 'Valore',
  'specs.tabs.label': 'Scegli per utilizzo',
  'specs.tabs.all': 'Tutti i prodotti',
  'specs.tabs.home': 'Per la casa',
  'specs.tabs.boiler': 'Centrali termiche',
  'specs.tabs.industrial': 'Lignina industriale',
  'specs.row.diameter': 'Diametro',
  'specs.row.length': 'Lunghezza',
  'specs.row.calorific': 'Potere calorifico',
  'specs.row.ash': 'Ceneri',
  'specs.row.moisture': 'Umidità',
  'specs.row.density': 'Densità apparente',
  'specs.row.fines': 'Fini',
  'specs.row.material': 'Materia prima',
  'specs.value.material': 'Legno di conifera (pino, abete rosso)',
  'specs.value.length': '10–40 mm',
  'specs.value.calorific': '≥ 4,9 kWh/kg',
  'specs.value.ash': '≤ 0,5 %',
  'specs.value.moisture': '≤ 8 %',
  'specs.value.density': '≥ 650 kg/m³',
  'specs.value.fines': '≤ 1 %',
  'specs.row.retailPrice': 'Prezzo al dettaglio',
  'specs.row.wholesalePrice': 'Prezzo all’ingrosso',
  'specs.value.retail': '{price} {perTon}, IVA {vat}% inclusa',
  'specs.value.wholesale': 'Su richiesta, da {min} tonnellate (carico completo)',

  'price.label': 'Prezzo',
  'price.perTon': 'a tonnellata',
  // "estone" on purpose: Italian IVA is 22%, and a bare 24% reads as a typo.
  // English and Polish name the Estonian rate the same way.
  'price.vatIncluded': 'IVA estone al {vat}% inclusa',
  'price.netLabel': 'IVA esclusa',
  'price.wholesaleNote': 'Ingrosso da {min} tonnellate: prezzo su richiesta',
  'price.retail.palletOrBigbag': 'Prezzo al dettaglio da 1 bancale o big bag',
  'price.retail.bigbag': 'Prezzo al dettaglio da 1 big bag',
  'price.retail.pallet': 'Prezzo al dettaglio da 1 bancale',

  'packaging.eyebrow': 'Confezioni',
  'packaging.title': 'Confezioni e consegna',
  'packaging.subtitle':
    'Scegli la confezione più adatta ai tuoi spazi di stoccaggio. Tutti i bancali sono cellofanati e protetti dalle intemperie.',
  'packaging.bags.title': 'Sacchi da 15 kg su bancale',
  'packaging.bags.desc':
    '65 sacchi per bancale, 975 kg in totale. Facili da movimentare e da stoccare: ideali per l’uso domestico.',
  'packaging.bags.spec1': '65 sacchi × 15 kg',
  'packaging.bags.spec2': '975 kg per bancale',
  'packaging.bags.spec3': 'Protezione con film termoretraibile',
  'packaging.bigbag.title': 'Big Bag da 1000 kg',
  'packaging.bigbag.desc':
    'Big bag con maniglie di sollevamento e scarico dal fondo. La soluzione più conveniente per stoccare grandi quantità.',
  'packaging.bigbag.spec1': 'Sacco da 1000 kg',
  'packaging.bigbag.spec2': 'Maniglie di sollevamento',
  'packaging.bigbag.spec3': 'Scarico dal fondo',
  'packaging.delivery.title': 'Consegna in Italia e in Europa',
  'packaging.delivery.desc':
    'Consegniamo in Italia e in qualsiasi altro paese, in container e a carico completo. In Estonia, Tallinn e contea di Harju comprese, consegniamo da 1 bancale. Il ritiro è possibile nel magazzino di Loo, a 3 minuti d’auto dal confine di Tallinn.',
  'packaging.delivery.spec1': 'Consegna in Italia',
  'packaging.delivery.spec2': 'Estonia, Paesi baltici e UE',
  'packaging.delivery.spec3': 'Bilico completo da 24 t',
  'packaging.cta': 'Richiedi un preventivo',

  // --- Where a product fits, fuel comparison, pickup and delivery -----------
  'fit.yes': 'Adatto a',
  'fit.no': 'Non adatto a',
  'fit.limit.woodStoves':
    'Stufe e camini a legna senza bruciatore a pellet: per questi ci sono i bricchetti di torba',
  'compare.eyebrow': 'Confronto',
  'compare.title': 'Confronta i quattro combustibili',
  'compare.lead':
    'Pellet, lignina e bricchetti di torba in un’unica tabella: prezzo, confezione, potere calorifico e apparecchio adatto. Prezzi al dettaglio, da 1 bancale o big bag.',
  'compare.col.fuel': 'Combustibile',
  'compare.col.price': 'Prezzo (IVA {vat}% inclusa)',
  'compare.col.use': 'Per quali apparecchi',
  'compare.peatAsh': 'Più alte che nel pellet',
  'compare.use.pellet6': 'Caldaie e stufe a pellet domestiche, bruciatori automatici',
  'compare.use.pellet8': 'Caldaie a pellet potenti, centrali termiche modulari e industriali',
  'compare.use.lignin':
    'Caldaie industriali a combustibile solido e a pellet, impianti di cogenerazione',
  'compare.use.peat':
    'Stufe e cucine a legna, inserti per camino chiusi, caldaie a combustibile solido',
  'local.eyebrow': 'Magazzino e consegna',
  'local.title': 'Ritiro al confine di Tallinn (Loo) e consegna nella contea di Harju',
  'local.pickup.title': 'Ritiro in magazzino',
  'local.pickup.text':
    '{street}, Loo: a 3 minuti d’auto dal confine di Tallinn e dal quartiere Lasnamäe. Da 1 bancale o big bag, {hours}.',
  'local.delivery.title': 'Consegna con scarico',
  'local.delivery.text':
    'Consegniamo a Tallinn, Maardu, Viimsi, nei comuni di Rae e Jõelähtme, in tutta la contea di Harju e nel resto dell’Estonia, con scarico tramite sponda idraulica e transpallet o camion con gru.',
  'local.wholesale.title': 'Ingrosso a carico completo',
  'local.wholesale.text':
    'Da {min} tonnellate verso l’Italia, l’Estonia, i Paesi baltici e il resto dell’UE, con certificato di qualità per ogni lotto. Prezzo all’ingrosso su richiesta.',

  'faq.eyebrow': 'FAQ',
  'faq.title': 'Domande frequenti sul pellet di legno',
  'faq.search': 'Cerca tra le domande',
  'faq.noResults': 'Nessun risultato. Prova un\'altra parola o chiedici direttamente.',
  'faq.topic.all': 'Tutti',
  'faq.topic.products': 'Prodotti e specifiche',
  'faq.topic.price': 'Prezzo e confezioni',
  'faq.topic.storage': 'Stoccaggio',
  'faq.topic.delivery': 'Consegna',
  'faq.q1': 'Meglio il pellet da 6 mm o da 8 mm?',
  'faq.a1':
    'Entrambi hanno la stessa qualità ENplus A1: potere calorifico {calorific}, ceneri {ash} e umidità {moisture}. Cambia il diametro. Il pellet da 6 mm è la scelta universale per caldaie domestiche, stufe a pellet e piccoli impianti; quello da 8 mm è ideale per grandi centrali termiche, bruciatori industriali e consumi elevati. Nel dubbio, verifica il diametro consigliato dal produttore della tua stufa o caldaia.',
  'faq.q2': 'Che cosa significa ENplus A1?',
  'faq.a2':
    'ENplus è la certificazione europea di qualità del pellet di legno e A1 è la sua classe più alta. Significa diametro uniforme, alta densità, basso contenuto di ceneri e minimo contenuto di fini: un pellet che brucia in modo pulito e mantiene puliti stufa, caldaia e canna fumaria.',
  'faq.q3': 'Quanto costa il pellet di legno?',
  'faq.a3':
    'Il pellet di legno ENplus A1 costa {price6} {perTon} da 6 mm e {price8} {perTon} da 8 mm: è il prezzo al dettaglio da 1 bancale o big bag. {vatNote} Da {min} tonnellate (carico completo) prepariamo un’offerta all’ingrosso. Per un preventivo preciso, indicaci quantità, confezione e indirizzo di consegna.',
  'faq.q4': 'Meglio i sacchi da 15 kg o il big bag?',
  'faq.a4':
    'I sacchi da 15 kg sono forniti su bancale: 65 sacchi, 975 kg per bancale, cellofanati e protetti dalle intemperie. Facili da movimentare e da stoccare, sono ideali per l’uso domestico. Il big bag da 1000 kg ha maniglie di sollevamento e scarico dal fondo: è la soluzione più conveniente per stoccare grandi quantità.',
  'faq.q5': 'Come si conserva il pellet di legno?',
  'faq.a5':
    'Il pellet va tenuto all’asciutto: l’umidità lo danneggia e ne riduce il potere calorifico. I nostri bancali sono cellofanati e protetti dalle intemperie, ma i sacchi aperti e i big bag vanno conservati al chiuso o sotto una tettoia.',
  'faq.q6': 'Dove consegnate il pellet di legno?',
  'faq.a6':
    'Consegniamo in Italia e in qualsiasi altro paese, in container e a carico completo (24 t). In Estonia, Tallinn e contea di Harju comprese, consegniamo da 1 bancale. Il ritiro è possibile nel magazzino di Loo ({street}), a 3 minuti d’auto dal confine di Tallinn.',
  'faq.q7': 'Il pellet contiene additivi?',
  'faq.a7':
    'No. Il pellet è prodotto con segatura fresca di conifera (pino, abete rosso), senza colle, leganti o additivi chimici: un combustibile naturale al 100% e rinnovabile.',

  'contact.eyebrow': 'Contatti',
  'contact.title': 'Richiedi un preventivo personalizzato',
  'contact.subtitle':
    'Indicaci la quantità desiderata e l’indirizzo di consegna: ti invieremo un preventivo entro un giorno lavorativo.',
  'contact.form.legend': 'Modulo di richiesta',
  'contact.form.name': 'Nome',
  'contact.form.namePlaceholder': 'Il tuo nome o la ragione sociale',
  'contact.form.email': 'E-mail',
  'contact.form.emailPlaceholder': 'nome@esempio.it',
  'contact.form.phone': 'Telefono',
  'contact.form.phonePlaceholder': '+39 312 345 6789',
  'contact.form.message': 'Messaggio',
  'contact.form.messagePlaceholder':
    'Quantità desiderata, confezione (sacchi da 15 kg / Big Bag) e indirizzo di consegna…',
  'contact.form.optional': 'facoltativo',
  'contact.form.submit': 'Invia richiesta',
  'contact.form.sending': 'Invio in corso…',
  'contact.form.success': 'Grazie! La tua richiesta è stata inviata. Ti risponderemo entro un giorno lavorativo.',
  'contact.form.error': 'Invio non riuscito. Riprova oppure chiamaci direttamente.',
  'contact.form.errorRequired': 'Campo obbligatorio',
  'contact.form.errorEmail': 'Inserisci un indirizzo e-mail valido',
  'contact.form.consent': 'Acconsento al trattamento dei miei dati personali per la gestione della mia richiesta.',
  'contact.form.privacyLink': 'Informativa sulla privacy',
  'contact.info.title': 'Recapiti',
  'contact.info.phone': 'Telefono',
  'contact.info.email': 'E-mail',
  'contact.info.address': 'Indirizzo',
  'contact.info.hours': 'Orari di apertura',
  'contact.info.hoursValue': 'Lun–Ven 9:00–17:00',
  'contact.info.company': 'Azienda',
  'contact.info.regCode': 'Registro imprese',
  'contact.info.vat': 'Partita IVA',
  'contact.info.country': 'Estonia',
  'contact.whatsapp': 'Scrivici su WhatsApp',
  'contact.quick.call': 'Chiama',
  'contact.quick.email': 'Scrivi un\'email',
  'contact.role.legend': 'Chi sei?',
  'contact.role.private': 'Cliente privato',
  'contact.role.company': 'Azienda con partita IVA',
  'contact.warehouse.title': 'Magazzino a Loo, al confine di Tallinn',
  'contact.warehouse.text':
    'Puoi ritirare l’ordine di persona, da 1 bancale: il magazzino è a 3 minuti d’auto dal confine di Tallinn e dal quartiere Lasnamäe. Consegniamo anche a Tallinn e in tutta la contea di Harju.',
  'contact.warehouse.map': 'Apri sulla mappa',
  'bar.call': 'Chiama',
  'contact.whatsappMessage':
    'Buongiorno! Vorrei richiedere un preventivo per il pellet di legno.',

  // --- Order card and order form -------------------------------------------
  'order.stock': 'Disponibile a Loo',
  'order.quick': 'Ordina',
  'order.whatsappMessage': 'Buongiorno! Vorrei ordinare: {product}.',
  'order.eyebrow': 'Ordine',
  'order.title': 'Calcola il prezzo e ordina',
  'order.subtitle':
    'Scegli prodotto e quantità e vedi subito il prezzo della merce. Confermiamo ordine e consegna entro un giorno lavorativo.',
  'order.product': 'Prodotto',
  'order.quantity': 'Quantità',
  'order.format.bags': 'Bancale da {palletKg} kg ({bags} × {bagKg} kg)',
  'order.format.bigbag': 'Big bag da {bigBagKg} kg',
  'order.format.pallet': 'Bancale da {peatPalletKg} kg ({packs})',
  'order.format.tons': 'A tonnellate',
  'order.method': 'Consegna o ritiro',
  'order.pickup': 'Ritiro a Loo, {street}',
  'order.delivery': 'Consegna all’indirizzo',
  'order.address': 'Indirizzo di consegna',
  'order.addressPlaceholder': 'Via, numero civico, città',
  'order.contactHint': 'Telefono o e-mail: ne basta uno.',
  'order.total': 'Prezzo della merce',
  'order.deliveryNote': 'Il costo della consegna sarà indicato nella risposta.',
  'order.wholesaleTotal': 'Prezzo all’ingrosso su richiesta',
  'order.submit': 'Invia ordine',

  'footer.tagline':
    'Pellet di legno premium dall’Estonia. Qualità ENplus A1, consegne affidabili e prezzi trasparenti.',
  'footer.navTitle': 'Navigazione',
  'footer.contactTitle': 'Contatti',
  'footer.legalTitle': 'Note legali',
  'footer.privacy': 'Informativa sulla privacy',
  'footer.rights': 'Tutti i diritti riservati.',
  'footer.visitsTotal': 'Visite totali',
  'footer.visitsToday': 'Oggi',
  'footer.socialTitle': 'Seguici',
  'footer.registry': 'Dati dell\'azienda nel registro',

  'privacy.meta.title': 'Informativa sulla privacy | KR Wood',
  'privacy.meta.description':
    'Informativa sulla privacy di KR Wood: come raccogliamo, utilizziamo e proteggiamo i tuoi dati personali ai sensi del GDPR.',
  'privacy.title': 'Informativa sulla privacy',
  'privacy.updated': 'Ultimo aggiornamento',
  'privacy.intro':
    'KR Wood rispetta la tua privacy e tratta i dati personali in conformità al Regolamento generale sulla protezione dei dati dell’Unione europea (GDPR). La presente informativa spiega quali dati raccogliamo e come li utilizziamo.',
  'privacy.s1.title': 'Quali dati raccogliamo',
  'privacy.s1.body':
    'Quando compili il modulo di contatto o d’ordine, raccogliamo nome, indirizzo e-mail, numero di telefono, contenuto del messaggio e dati dell’ordine, compreso l’indirizzo di consegna. Li fornisci volontariamente.',
  'privacy.s2.title': 'Come utilizziamo i dati',
  'privacy.s2.body':
    'Utilizziamo i tuoi dati esclusivamente per rispondere alla tua richiesta, preparare un preventivo ed evadere l’eventuale ordine. Non utilizziamo i tuoi dati a fini di marketing senza uno specifico consenso.',
  'privacy.s3.title': 'Comunicazione dei dati',
  'privacy.s3.body':
    'Non vendiamo né cediamo a terzi i tuoi dati personali. I dati possono essere comunicati esclusivamente ai partner logistici, per evadere un ordine, o alle autorità, quando previsto dalla legge.',
  'privacy.s4.title': 'Conservazione dei dati',
  'privacy.s4.body':
    'Conserviamo i dati delle richieste per un massimo di 24 mesi dall’ultimo contatto, dopodiché vengono cancellati. I documenti contabili sono conservati per il periodo previsto dalla legge.',
  'privacy.s5.title': 'Cookie',
  'privacy.s5.body':
    'Questo sito è statico e non utilizza cookie di tracciamento né strumenti di analisi di terze parti. I font sono ospitati sul nostro server, perciò nessuno dei tuoi dati viene trasmesso a servizi esterni. Il contatore delle visite nel piè di pagina funziona sul nostro server e memorizza solo totali aggregati; per non conteggiare due volte la stessa visita utilizza la memoria di sessione del browser e non registra alcun dato personale.',
  'privacy.s5.titleAnalytics': 'Cookie e statistiche',
  'privacy.s5.bodyAnalytics':
    'Questo sito non utilizza cookie di tracciamento. Per misurare il numero di visitatori utilizziamo Cloudflare Web Analytics, che non imposta cookie, non crea profili dei visitatori e non ti segue su altri siti: vengono raccolti solo dati aggregati, come il numero di pagine visualizzate e la posizione approssimativa a livello di Paese. Il responsabile del trattamento è Cloudflare, Inc. (USA). I font sono ospitati sul nostro server. Il contatore delle visite nel piè di pagina funziona sul nostro server e memorizza solo totali aggregati.',
  'privacy.s6.title': 'I tuoi diritti',
  'privacy.s6.body':
    'Hai il diritto di chiedere l’accesso ai tuoi dati, la loro rettifica o cancellazione, nonché la limitazione del trattamento e la portabilità dei dati. Per esercitare questi diritti, scrivici all’indirizzo e-mail indicato qui sotto.',
  'privacy.s7.title': 'Contatti',
  'privacy.s7.body': 'Per qualsiasi domanda relativa alla privacy, scrivici all’indirizzo:',
  'privacy.back': 'Torna alla home page',

  // --- Lignin pellets landing page ----------------------------------------
  'nav.lignin': 'Pellet di lignina',

  'lignin.meta.title': 'Pellet di lignina 8 mm | Big Bag da 1000 kg | KR Wood',
  'lignin.meta.description':
    'Pellet di lignina 8 mm in big bag da 1000 kg, con consegna in Italia: biocombustibile ad alto potere calorifico e materia prima per asfalti e calcestruzzo.',
  'lignin.meta.imageAlt':
    'Mucchio di pellet di lignina da 8 mm su un piano di legno scuro, accanto a un barattolo di vetro con un campione',

  'lignin.hero.badge': '8 mm · Big Bag 1000 kg',
  'lignin.hero.title': 'Pellet di lignina',
  'lignin.hero.titleAccent': 'Combustibile ad alta densità energetica e materia prima industriale',
  'lignin.answer.text':
    'KR-Wood OÜ vende pellet di lignina da 8 mm ad alta densità energetica a {price} a tonnellata (IVA estone {vat}% inclusa), in big bag industriali da {bigBagKg} kg. Potere calorifico {calorific}, ceneri {ash}, umidità {moisture}. In Italia consegniamo a carico completo da {min} tonnellate; dal magazzino di Loo ({street}, al confine di Tallinn) vendiamo da 1 big bag.',

  'lignin.overview.eyebrow': 'Il prodotto',
  'lignin.overview.title': 'Che cos’è il pellet di lignina',
  'lignin.overview.p1':
    'Dopo la cellulosa, la lignina è il polimero organico più diffuso sulla Terra: lega tra loro le fibre vegetali e rende rigido il legno. Isolata come sottoprodotto dell’industria della cellulosa e delle bioraffinerie, ha un contenuto energetico nettamente superiore a quello della cellulosa che la circonda, ed è proprio questo a renderla preziosa come combustibile.',
  'lignin.overview.p2':
    'Forse usi già la lignina senza saperlo. Nella produzione del normale pellet di legno la lignina funge spesso da legante naturale al posto dell’amido: calore e pressione ammorbidiscono la lignina contenuta nel legno stesso, che poi si indurisce e tiene insieme ogni pellet, senza bisogno di colle sintetiche. Questo prodotto concentra la stessa sostanza in un pellet a sé.',

  'lignin.benefits.title': 'Vantaggi principali',
  'lignin.benefits.b1.title': 'Potere calorifico più elevato',
  'lignin.benefits.b1.text':
    'La lignina contiene più energia per chilogrammo rispetto alla cellulosa: ogni tonnellata sviluppa quindi più calore del normale pellet di legno.',
  'lignin.benefits.b2.title': 'Logistica pronta per grandi volumi',
  'lignin.benefits.b2.text':
    'I big bag da 1000 kg con maniglie di sollevamento si movimentano con carrello elevatore o sollevatore telescopico: nessun sacco da spostare a mano e nessun bancale da smontare.',
  'lignin.benefits.b3.title': 'Materiale a doppio impiego',
  'lignin.benefits.b3.text':
    'Lo stesso prodotto funge sia da biocombustibile solido sia da materia prima per l’edilizia, l’industria chimica e l’agricoltura.',
  'lignin.benefits.b4.title': 'Sottoprodotto rinnovabile',
  'lignin.benefits.b4.text':
    'La lignina si recupera da processi industriali già esistenti, non da legno coltivato a scopo energetico: nessuna pressione aggiuntiva sulle foreste.',

  'lignin.audience.title': 'A chi si rivolge',
  'lignin.audience.a1':
    'Centrali termiche industriali e impianti di cogenerazione che cercano una maggiore densità energetica per tonnellata',
  'lignin.audience.a2':
    'Impianti di asfalto e produttori di calcestruzzo che impiegano la lignina come modificante o fluidificante',
  'lignin.audience.a3': 'Aziende chimiche e bioraffinerie che si approvvigionano di lignina come materia prima',
  'lignin.audience.a4': 'Aziende agroindustriali e mangimistiche che realizzano adsorbenti e ammendanti del suolo',
  'lignin.limit.i1': 'Camini e stufe domestiche',
  'lignin.limit.i2':
    'Caldaie a pellet domestiche: con ceneri {ash} serve un bruciatore a pulizia meccanica',

  'lignin.specs.title': 'Dati tecnici',
  'lignin.specs.subtitle':
    'Forniamo un unico formato standard. Con ogni consegna è disponibile un certificato di analisi completo.',
  'lignin.row.packaging': 'Confezione',
  'lignin.row.origin': 'Materia prima',
  'lignin.value.diameter': '8 mm',
  'lignin.value.length': '10–40 mm',
  'lignin.value.packaging': 'Big Bag da 1000 kg',
  'lignin.value.calorific': '≥ 5,0 kWh/kg',
  'lignin.value.moisture': '≤ 10 %',
  'lignin.value.ash': '≤ 3 %',
  'lignin.value.density': '≥ 600 kg/m³',
  'lignin.value.origin': 'Lignina di origine legnosa',
  'lignin.specs.note':
    'I valori sono quelli tipici di questa classe. I dati esatti di ogni lotto sono confermati nel certificato di analisi che lo accompagna.',

  'lignin.apps.eyebrow': 'Oltre il riscaldamento',
  'lignin.apps.title': 'Applicazioni industriali alternative della lignina',
  'lignin.apps.subtitle':
    'La lignina è un materiale piattaforma: la sua struttura fenolica, il potere legante e l’idrofobicità la rendono utile ben oltre il settore energetico.',

  'lignin.apps.roads.title': 'Costruzioni stradali, asfalto e bitume',
  'lignin.apps.roads.lead':
    'L’impiego della lignina in più rapida crescita. Aggiunta al bitume e alle pavimentazioni stradali, sostituisce in parte il legante di origine petrolifera con un’alternativa di origine biologica e agisce da antiossidante.',
  'lignin.apps.roads.i1': 'Aumenta la durabilità e la vita utile delle pavimentazioni stradali',
  'lignin.apps.roads.i2': 'Protegge dalla fessurazione e rallenta l’invecchiamento del bitume',
  'lignin.apps.roads.i3': 'Migliora la resistenza agli sbalzi di temperatura e agli stress termici',

  'lignin.apps.concrete.title': 'Calcestruzzo e materiali da costruzione',
  'lignin.apps.concrete.i1': 'I lignosolfonati agiscono da fluidificanti e aumentano la resistenza del calcestruzzo',
  'lignin.apps.concrete.i2': 'Riduce l’acqua d’impasto a parità di lavorabilità',
  'lignin.apps.concrete.i3': 'Impiegata come legante nella produzione di pannelli e compositi',

  'lignin.apps.agri.title': 'Agricoltura e zootecnia',
  'lignin.apps.agri.i1': 'Adsorbenti per il bestiame: trattengono ed eliminano le micotossine presenti nei mangimi',
  'lignin.apps.agri.i2': 'Fertilizzanti e ammendanti: migliorano struttura, aerazione e ritenzione idrica del suolo',
  'lignin.apps.agri.i3': 'Agrochimica: disperdente nelle formulazioni di agrofarmaci',

  'lignin.apps.chem.title': 'Industria chimica',
  'lignin.apps.chem.i1': 'Produzione di vanillina',
  'lignin.apps.chem.i2': 'Plastiche e resine, in sostituzione del fenolo tossico',
  'lignin.apps.chem.i3': 'Precursore della fibra di carbonio',
  'lignin.apps.chem.i4': 'Carbone attivo',

  'lignin.apps.oil.title': 'Industria petrolifera e metallurgia',
  'lignin.apps.oil.i1': 'Additivo per fluidi di perforazione',
  'lignin.apps.oil.i2': 'Legante nelle sabbie da fonderia',

  'lignin.apps.eco.title': 'Ecologia e bonifiche',
  'lignin.apps.eco.i1':
    'Bonifica degli sversamenti di petrolio: la lignina agisce da assorbente idrofobo e trattiene gli idrocarburi in acqua e nel suolo',

  'lignin.faq.eyebrow': 'FAQ',
  'lignin.faq.title': 'Domande frequenti sul pellet di lignina',
  'lignin.faq.q1': 'Che cos’è il pellet di lignina?',
  'lignin.faq.a1':
    'Il pellet di lignina è un pellet da 8 mm di diametro ottenuto pressando la lignina, il polimero naturale che lega tra loro le fibre del legno e lo rende rigido. La lignina si recupera come sottoprodotto dell’industria della cellulosa e delle bioraffinerie e contiene più energia per chilogrammo della cellulosa che la circonda.',
  'lignin.faq.q2': 'Che differenza c’è tra il pellet di lignina e il normale pellet di legno?',
  'lignin.faq.a2':
    'Il pellet di lignina ha un potere calorifico di {calorific} (pellet di legno ENplus A1: {pelletCalorific}), quindi ogni tonnellata sviluppa più calore. Il contenuto di ceneri è però più elevato: {ash} contro {pelletAsh} del pellet di legno. Il pellet di lignina è fornito esclusivamente in big bag da 1000 kg e si utilizza non solo come combustibile, ma anche come materia prima industriale.',
  'lignin.faq.q3': 'A chi è adatto il pellet di lignina?',
  'lignin.faq.a3':
    'Soprattutto alle centrali termiche industriali e agli impianti di cogenerazione che cercano più energia per tonnellata. Come materia prima, la lignina è utilizzata anche da produttori di asfalto e calcestruzzo, aziende chimiche e bioraffinerie, nonché da aziende agroindustriali e mangimistiche.',
  'lignin.faq.q4': 'A che cosa serve la lignina, oltre al riscaldamento?',
  'lignin.faq.a4':
    'Aggiunta al bitume e all’asfalto, la lignina prolunga la vita utile delle pavimentazioni stradali e rallenta l’invecchiamento del bitume. Nel calcestruzzo i lignosolfonati agiscono da fluidificanti. Dalla lignina si ricavano inoltre adsorbenti per mangimi, ammendanti, vanillina, resine, fibra di carbonio e carbone attivo; si impiega anche nei fluidi di perforazione, nelle sabbie da fonderia e nella bonifica degli sversamenti di petrolio.',
  'lignin.faq.q5': 'Come viene consegnato il pellet di lignina?',
  'lignin.faq.a5':
    'Il pellet di lignina è fornito in big bag da 1000 kg, che grazie alle maniglie di sollevamento si movimentano con carrello elevatore o sollevatore telescopico. In Italia e nel resto d’Europa consegniamo a carico completo da {min} tonnellate; singoli big bag si ritirano nel magazzino di Loo, alle porte di Tallinn, o si ricevono in Estonia.',
  'lignin.faq.q6': 'Quanto costa il pellet di lignina?',
  'lignin.faq.a6':
    'Il pellet di lignina costa {price} {perTon}: è il prezzo al dettaglio da 1 big bag. {vatNote} Da {min} tonnellate (carico completo) prepariamo un’offerta all’ingrosso. Per un preventivo preciso, indicaci quantità e indirizzo di consegna.',
  'lignin.faq.q7': 'Ogni consegna è accompagnata da un certificato di analisi?',
  'lignin.faq.a7':
    'Sì. I valori riportati nella tabella dei dati tecnici sono quelli tipici di questa classe; i dati esatti di ogni lotto sono confermati nel certificato di analisi che lo accompagna.',


  // --- Peat briquettes landing page ----------------------------------------
  'nav.peat': 'Bricchetti di torba',

  'peat.meta.title': 'Bricchetti di torba disponibili — KR Wood Estonia',
  'peat.meta.description':
    'Bricchetti di torba per casa e industria: combustione lunga e regolare, circa 4,2 kWh/kg, basso tenore di zolfo. Disponibili in Estonia, 1000 kg per bancale.',

  'peat.hero.title': 'Bricchetti di torba',
  'peat.hero.titleAccent': 'Calore lungo e costante per casa e industria',
  'peat.answer.text':
    'KR-Wood OÜ vende bricchetti di torba pressata a {price} a tonnellata (IVA estone {vat}% inclusa), su bancale da {peatPalletKg} kg ({packs}). Il potere calorifico è {calorific} e, riducendo l’aria, la brace dura {burn}. Si ritirano nel magazzino di Loo ({street}, al confine di Tallinn) o si ricevono in Estonia da 1 bancale; in Italia consegniamo a carico completo da {min} tonnellate.',

  'peat.row.form': 'Forma',
  'peat.row.burn': 'Durata di combustione',
  'peat.row.availability': 'Disponibilità',
  'peat.row.pallet': 'Bancale',
  'peat.row.equiv': 'Energia di 1 tonnellata',
  'peat.value.material': 'Torba fresata',
  'peat.value.form': 'Bricchetto pressato, senza leganti',
  'peat.value.calorific': '≈ 4,2 kWh/kg',
  'peat.value.moisture': '≤ 20 %',
  'peat.value.burn': 'fino a ~8 h',
  'peat.value.woodCalorific': '≈ 4,6 kWh/kg',
  'peat.value.packaging': '96 confezioni, 1000 kg in totale',
  'peat.value.palletWeight': '1000 kg',
  'peat.fact.pallet': '96 confezioni per bancale',
  'peat.value.gas': '9,3 kWh/m³',
  'peat.value.equiv': '450–500 m³',

  'peat.equiv.eyebrow': 'Contenuto energetico',
  'peat.equiv.from': '1 tonnellata di bricchetti di torba',
  'peat.equiv.to': 'di gas naturale',
  'peat.equiv.note':
    'In base al potere calorifico inferiore: bricchetti di torba {calorific} (umidità {moisture}), gas naturale {gas}. I bricchetti più secchi si avvicinano al valore superiore.',

  'peat.about.eyebrow': 'Panoramica del prodotto',
  'peat.about.title': 'Che cos’è il bricchetto di torba e come brucia?',
  'peat.about.lead':
    'Il bricchetto di torba è un combustibile solido ricavato dalla torba fresata: la torba viene essiccata fino a una bassa umidità e pressata ad alta pressione, senza colla né altri leganti. Una volta acceso, brucia prima con una fiamma breve e poi arde lentamente per ore, cedendo un calore costante.',
  'peat.about.made.title': 'Come si produce',
  'peat.about.made.text':
    'La torba è materia vegetale parzialmente decomposta che si è accumulata nelle torbiere nel corso di migliaia di anni. Per i bricchetti, lo strato superficiale di una torbiera drenata viene fresato in una granella fine, essiccato prima sul campo e poi in stabilimento, e pressato in bricchetti. Con la pressione e il calore, i composti naturali della torba stessa legano le particelle tra loro, così il bricchetto resta compatto senza additivi. Il risultato è molto più denso della torba sciolta o della legna da ardere: in ogni sacco e in ogni metro cubo di magazzino c’è più energia.',
  'peat.about.burn.title': 'Come brucia',
  'peat.about.burn.text':
    'Una volta acceso, il bricchetto rilascia prima i gas volatili e brucia con una fiamma breve e viva. Quando questi si sono consumati, si forma uno strato di brace che brucia lentamente dall’esterno verso l’interno: è la fase lunga, quella che scalda in modo uniforme la stufa o la caldaia. Essendo denso e omogeneo, il bricchetto mantiene a lungo la sua forma mentre brucia e la resa termica resta stabile. Riducendo l’aria quando le fiamme si sono calmate, un focolare pieno arde per diverse ore — fino a circa 8 ore secondo i produttori, a seconda della stufa e del tiraggio.',
  'peat.about.use.title': 'Come usarli',
  'peat.about.use.text':
    'Avvia il fuoco con legnetti o qualche ciocco e aggiungi i bricchetti quando c’è già un letto di brace. Disponili senza stiparli, perché l’aria possa raggiungerli, e chiudi in parte la serranda dell’aria quando le fiamme si sono calmate: meno aria significa una combustione più lunga. I bricchetti di torba sono adatti a stufe, cucine a legna, inserti per camino chiusi e caldaie a combustibile solido progettati per legna o carbone; non vanno usati nei bruciatori a pellet.',

  'peat.benefits.title': 'Vantaggi dei bricchetti di torba',
  'peat.benefits.b1.title': 'Lunga durata di combustione',
  'peat.benefits.b1.text':
    'Una carica arde per ore — fino a circa 8 ore secondo i produttori — così la stufa si può caricare la sera e la casa resta calda fino al mattino.',
  'peat.benefits.b2.title': 'Senza l’odore acre del carbone',
  'peat.benefits.b2.text':
    'A differenza del carbone, i bricchetti di torba bruciano senza un odore di fumo pesante e acre.',
  'peat.benefits.b3.title': 'Basso tenore di zolfo',
  'peat.benefits.b3.text':
    'La torba contiene molto meno zolfo della maggior parte dei carboni. Meno zolfo significa meno depositi corrosivi: caldaia, stufa e canna fumaria si conservano meglio.',
  'peat.benefits.b4.title': 'Cenere per l’orto',
  'peat.benefits.b4.text':
    'La cenere è ricca di minerali e alcalina. Una volta fredda, si può spargere in uno strato sottile su aiuole e prato come fertilizzante e ammendante, purché insieme ai bricchetti non sia stato bruciato nient’altro.',
  'peat.benefits.b5.title': 'Tanto calore in poco spazio',
  'peat.benefits.b5.text':
    'Una tonnellata di bricchetti di torba dà all’incirca lo stesso calore di {equiv} di gas naturale e, a parità di calore, i bricchetti compatti occupano meno spazio della legna da ardere.',

  'peat.uses.eyebrow': 'Impieghi',
  'peat.uses.title': 'Dove usare i bricchetti di torba',
  'peat.uses.subtitle':
    'Ovunque ci sia un focolare progettato per legna o carbone: dalla casa privata alla centrale termica industriale.',
  'peat.uses.home.title': 'Uso domestico',
  'peat.uses.home.lead':
    'Un ottimo combustibile per case e seconde case, soprattutto di notte, quando conta una combustione lunga e regolare più di una fiamma veloce.',
  'peat.uses.home.i1': 'Stufe e cucine a legna',
  'peat.uses.home.i2': 'Inserti per camino chiusi',
  'peat.uses.home.i3': 'Caldaie a combustibile solido',
  'peat.uses.industry.title': 'Industria e grandi utenze',
  'peat.uses.industry.lead': 'Un combustibile solido diffuso nelle aziende con una propria centrale termica:',
  'peat.uses.industry.i1': 'Allevamenti avicoli',
  'peat.uses.industry.i2': 'Serre',
  'peat.uses.industry.i3': 'Fornaci di laterizi e cementifici',
  'peat.uses.industry.i4': 'Caseifici e conservifici',
  'peat.uses.industry.i5': 'Piscine e centri benessere',
  'peat.uses.industry.i6': 'Centrali termiche industriali e comunali',
  'peat.uses.industry.i7': 'Centrali termoelettriche',
  'peat.limit.i1': 'Bruciatori automatici e stufe a pellet: richiedono pellet da 6 o 8 mm',

  'peat.specs.title': 'Dati tecnici',
  'peat.specs.subtitle':
    'Valori tipici dei bricchetti di torba. Insieme al preventivo, chiedici i dati del lotto attuale.',
  'peat.specs.note':
    'Potere calorifico e umidità sono valori di riferimento per i bricchetti di torba, tratti dalla metodologia estone per il calcolo della prestazione energetica degli edifici. La durata di combustione dipende dalla stufa e dal tiraggio.',

  'peat.ash.eyebrow': 'Dopo la combustione',
  'peat.ash.title': 'Cosa fare con la cenere?',
  'peat.ash.lead':
    'I bricchetti di torba lasciano più cenere dei bricchetti di legno, quindi conviene sapere cosa farne. Una volta fredda, la cenere è ricca di calcio e fortemente alcalina: in giardino agisce soprattutto come la calce e, con moderazione, anche come fertilizzante.',
  'peat.ash.s1.title': 'Lasciala raffreddare in sicurezza',
  'peat.ash.s1.text':
    'Raccogli la cenere in un contenitore di metallo con coperchio e portala all’aperto, su una superficie non infiammabile, lontano da pareti e cataste di legna. La cenere può restare calda per diversi giorni: finché non è completamente fredda, non metterla in bidoni di plastica, sacchetti o insieme alla carta.',
  'peat.ash.s2.title': 'Usala in giardino',
  'peat.ash.s2.text':
    'Spargi la cenere fredda in uno strato sottile sui terreni acidi — prato, sotto gli alberi da frutto, aiuole di cavoli e di fiori — oppure aggiungila al compost a strati sottili. Il momento migliore è la primavera. Fino all’uso tienila all’asciutto: la pioggia ne dilava i nutrienti. È caustica, quindi usa i guanti e non spargerla quando c’è vento.',
  'peat.ash.s3.title': 'Dove non usarla',
  'peat.ash.s3.text':
    'Non intorno alle piante acidofile (mirtilli, mirtilli rossi, rododendri, erica), non sull’aiuola delle patate prima di piantarle, perché favorisce la scabbia, e non su terreni con pH già pari o superiore a 7. Non mescolarla con letame fresco o concimi azotati e non usarla affatto se nel focolare sono stati bruciati carbone, legno verniciato, plastica o carta patinata.',
  'peat.ash.s4.title': 'Quello che avanza',
  'peat.ash.s4.text':
    'D’inverno la cenere fredda funziona anche come antiscivolo sui vialetti ghiacciati. Quella che non usi smaltiscila secondo le regole di raccolta del tuo comune.',
  'peat.ash.table.title': 'Composizione della cenere',
  'peat.ash.table.lead':
    'Analisi di laboratorio del produttore sulla cenere dei bricchetti di torba bruciati. Spiccano il calcio ({calcium}) e il pH elevato ({ph}); potassio e azoto sono scarsi.',
  'peat.ash.table.note': 'Valori forniti dal produttore; possono variare da lotto a lotto.',
  'peat.ash.row.ash': 'Contenuto di ceneri',
  'peat.ash.row.organic': 'Sostanza organica',
  'peat.ash.row.carbon': 'Carbonio totale (C)',
  'peat.ash.row.nitrogen': 'Azoto totale (N)',
  'peat.ash.row.phosphorus': 'Fosforo totale (P₂O₅)',
  'peat.ash.row.potassium': 'Potassio totale (K₂O)',
  'peat.ash.row.calcium': 'Calcio (Ca)',
  'peat.ash.row.magnesium': 'Magnesio (Mg)',
  'peat.ash.row.copper': 'Rame (Cu)',
  'peat.ash.row.zinc': 'Zinco (Zn)',
  'peat.ash.row.cobalt': 'Cobalto (Co)',
  'peat.ash.row.nickel': 'Nichel (Ni)',
  'peat.ash.row.manganese': 'Manganese (Mn)',
  'peat.ash.row.ph': 'pH',

  'peat.faq.eyebrow': 'FAQ',
  'peat.faq.title': 'Domande frequenti sui bricchetti di torba',
  'peat.faq.q1': 'Che cos’è il bricchetto di torba?',
  'peat.faq.a1':
    'Il bricchetto di torba è un combustibile solido ricavato dalla torba fresata, essiccata e pressata ad alta pressione in bricchetti compatti senza leganti. Il suo potere calorifico è di {calorific} e una tonnellata di bricchetti dà all’incirca lo stesso calore di {equiv} di gas naturale.',
  'peat.faq.q2': 'Quanto dura la combustione di un bricchetto di torba?',
  'peat.faq.a2':
    'Riducendo l’aria dopo l’accensione, un focolare pieno arde per diverse ore — {burn} secondo i produttori. La durata effettiva dipende dalla stufa, dal tiraggio e da quanto è pieno il focolare.',
  'peat.faq.q3': 'Si possono bruciare i bricchetti di torba in una caldaia a pellet?',
  'peat.faq.a3':
    'No. Il bruciatore a pellet alimenta il combustibile in automatico e richiede pellet di dimensioni definite. I bricchetti di torba sono pensati per stufe, cucine a legna, inserti per camino chiusi e caldaie a combustibile solido caricate a mano. Per una caldaia a pellet scegli il nostro pellet di legno ENplus A1.',
  'peat.faq.q4': 'Bricchetti di torba o bricchetti di legno: cosa scegliere?',
  'peat.faq.a4':
    'Entrambi sono adatti a stufe e caldaie a combustibile solido caricate a mano. I bricchetti di legno danno un po’ più di calore per chilogrammo ({woodCalorific}, contro {calorific} della torba), bruciano più caldi e più in fretta, con una fiamma più viva, e lasciano poca cenere. I bricchetti di torba ardono più a lungo e in modo più uniforme, quindi sono la scelta migliore per la notte, ma lasciano sensibilmente più cenere. Molti li combinano: legno per scaldare in fretta, torba per mantenere il calore per ore.',
  'peat.faq.q5': 'Quanto costano i bricchetti di torba?',
  'peat.faq.a5':
    'I bricchetti di torba costano {price} {perTon} (un bancale: {packaging}): è il prezzo al dettaglio da 1 bancale. {vatNote} Da {min} tonnellate (carico completo) prepariamo un’offerta all’ingrosso. Sono disponibili a magazzino: si ritirano a Loo o si ricevono con consegna.',
  'peat.faq.q6': 'La cenere dei bricchetti di torba si può usare in giardino?',
  'peat.faq.a6':
    'Sì, con moderazione. La cenere è ricca di calcio ({calcium}) e fortemente alcalina (pH {ph}), quindi in giardino agisce soprattutto come la calce; contiene poco potassio e poco azoto. Spargi la cenere fredda in uno strato sottile sui terreni acidi, ma non sotto le piante acidofile né sulle aiuole di patate. È più abbondante di quella dei bricchetti di legno, quindi il cassetto della cenere va svuotato più spesso.',
  'peat.faq.q7': 'Come conservare i bricchetti di torba?',
  'peat.faq.a7':
    'All’asciutto, al coperto e sollevati da terra, per esempio su un bancale o uno scaffale in una rimessa o nel locale caldaia. I bricchetti che assorbono umidità rendono meno calore e possono sbriciolarsi.',

  'peat.faq.q8': 'Come sono confezionati i bricchetti di torba?',
  'peat.faq.a8':
    'I bricchetti di torba sono forniti in confezioni su bancale: un bancale contiene {packaging}. Per un preventivo, indicaci la quantità di cui hai bisogno e l’indirizzo di consegna.',



  // Peat briquette card in the home page's product grid (02.12.2026).
  'specs.peat.desc':
    'Per stufe e caldaie a combustibile solido: torba essiccata e pressata ad alta pressione, brucia a lungo e in modo regolare per tutta la notte.',
  'specs.peat.badge': 'Calore di lunga durata',
  // Pre-fills the contact form's message when a product card's button is used.
  'contact.quote.prefill': 'Vorrei un preventivo per: {product}.',
  'calc.eyebrow': 'Calcolatore d\'ordine',
  'calc.title': 'Calcola il tuo ordine',
  'calc.subtitle':
    'Scegli combustibile, confezione e quantità: vedrai subito il peso totale, il numero di confezioni e l\'energia termica indicativa.',
  'calc.fuel': 'Combustibile',
  'calc.quantity': 'Quantità (bancali / Big Bag)',
  'calc.less': 'Meno',
  'calc.more': 'Di più',
  'calc.result.title': 'Il tuo ordine',
  'calc.result.weight': 'Peso totale',
  'calc.result.packs': 'Confezioni',
  'calc.result.energy': 'Energia termica',
  'calc.result.energyNote': 'Indicativa, dal potere calorifico',
  'calc.truck': 'Camion completo (24 t)',
  'calc.unit.bags': '{n} sacchi',
  'calc.unit.bigbags': '{n} Big Bag',
  'calc.unit.packs': '{n} confezioni',
  'calc.cta': 'Richiedi un preventivo per questa quantità',
  'calc.summary': '{quantity} {format}: {weight} kg in totale ({packs}).',
  'calc.noscript': 'Il calcolatore richiede JavaScript. Scrivici e prepareremo un preventivo.',
};

/* -------------------------------------------------------------------------- */

export const ui: Record<Lang, Dictionary> = { et, ru, en, pl, it };

/* -------------------------------------------------------------------------- */
/* Market-specific copy                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Copy that deliberately exists in one market only.
 *
 * The dictionaries above are exhaustive on purpose — a key missing from
 * one of them is a bug, and `npm run check` catches it. This layer is the
 * opposite: the keys here are *expected* to be absent from most locales,
 * because the section they drive is written for a single market. Translating
 * it would mean shipping copy nobody reads, and an empty stub would render a
 * blank section.
 *
 * A component looks a key up and renders its section only if something comes
 * back, so the section appears wherever its copy exists and nowhere else.
 * Opening another market is then a change to this data, not to any component.
 *
 * Do not move general copy in here to dodge translating it.
 */
const plOnly = {
  // Wholesale and delivery — Polish buyers search transactional terms
  // (hurt, tir 24 t, import) that the other two markets do not.
  'lignin.trade.eyebrow': 'Hurt i dostawa',
  'lignin.trade.title': 'Pellet ligninowy hurtowo — prosto od producenta',
  'lignin.trade.lead':
    'Dla odbiorców przemysłowych jesteśmy producentem i hurtownią pelletu jednocześnie — towar jedzie z naszego zakładu pod Tallinnem, nie od pośrednika. Kupujesz w cenie hurtowej, z jednym punktem kontaktu na całe zamówienie.',

  'lignin.trade.i1.title': 'Pełne tiry 24 t',
  'lignin.trade.i1.text':
    'Do Polski sprzedajemy pełne naczepy big bagów 1000 kg, czyli pellet 24t. Przy takim wolumenie koszt transportu na tonę jest najniższy.',

  'lignin.trade.i2.title': 'Dostawa na terenie całej Polski',
  'lignin.trade.i2.text':
    'Transport organizujemy sami — pellet z dostawą pod wskazany adres zakładu lub bazy magazynowej, w dowolnym regionie kraju.',

  'lignin.trade.i3.title': 'Import pelletu z Estonii bez odprawy',
  'lignin.trade.i3.text':
    'Estonia i Polska należą do jednolitego rynku UE, więc import pelletu nie wymaga cła ani odprawy celnej. Zasady rozliczenia VAT przy zakupie firmowym potwierdzamy w ofercie.',

  'lignin.trade.i4.title': 'Szukasz pelletu drzewnego?',
  'lignin.trade.i4.text':
    'Jako producent pelletu drzewnego oferujemy również pellet ENplus® A1 w średnicach 6 i 8 mm: pellet na palecie (65 worków po 15 kg, 975 kg na palecie) albo w big bagach 1000 kg. Cała paleta pelletu i pełne tiry dostępne z tego samego zakładu.',
} as const;

export type MarketKey = keyof typeof plOnly;

/** Per-locale market copy. Every entry is optional, by design. */
export const uiMarket: Partial<Record<Lang, Partial<Record<MarketKey, string>>>> = {
  pl: plOnly,
};
