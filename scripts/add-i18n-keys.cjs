/**
 * Dev helper: inserts new translation keys into every dictionary of
 * src/i18n/ui.ts right after an existing anchor key (same order everywhere).
 *
 *   node scripts/add-i18n-keys.cjs keys.json
 *
 * keys.json:
 *   { "anchor": "hero.ctaSecondary",
 *     "keys": { "hero.ctaB2b": { "et": "…", "ru": "…", "en": "…", "pl": "…", "it": "…" } } }
 *
 * The dictionaries are located by their `const et|ru|en|pl|it` declarations.
 */
const fs = require('fs');

const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const file = 'src/i18n/ui.ts';
let source = fs.readFileSync(file, 'utf8');
const crlf = source.includes('\r\n');
if (crlf) source = source.replace(/\r\n/g, '\n');
const lines = source.split('\n');

const BACKSLASH = String.fromCharCode(92);
const quote = (value) =>
  "'" + String(value).split(BACKSLASH).join(BACKSLASH + BACKSLASH).split("'").join(BACKSLASH + "'") + "'";

// In the order the dictionaries stand in the file.
const languages = ['et', 'ru', 'en', 'pl', 'it'];
const declaration = (lang) => new RegExp(`^(export )?const ${lang}\\b`);

// Work from the last dictionary to the first, so line numbers above stay valid.
for (const lang of [...languages].reverse()) {
  const from = lines.findIndex((line) => declaration(lang).test(line));
  if (from < 0) throw new Error(`нет словаря ${lang}`);
  const next = languages.slice(languages.indexOf(lang) + 1).map((l) => lines.findIndex((line) => declaration(l).test(line)));
  const to = next.length ? next[0] : lines.length;

  let at = -1;
  for (let i = from; i < to; i++) {
    if (lines[i].startsWith(`  '${spec.anchor}':`)) {
      at = i;
      break;
    }
  }
  if (at < 0) throw new Error(`${lang}: нет ключа-якоря ${spec.anchor}`);

  // The anchor entry may continue on the next line (value on its own line).
  let end = at;
  while (/:\s*$/.test(lines[end]) || !/,\s*$/.test(lines[end])) end++;

  const added = [];
  for (const [key, values] of Object.entries(spec.keys)) {
    if (values[lang] === undefined) throw new Error(`${key}: нет перевода ${lang}`);
    const oneLine = `  '${key}': ${quote(values[lang])},`;
    added.push(oneLine.length > 100 ? `  '${key}':\n    ${quote(values[lang])},` : oneLine);
  }
  lines.splice(end + 1, 0, ...added.join('\n').split('\n'));
}

const result = lines.join('\n');
fs.writeFileSync(file, crlf ? result.replace(/\n/g, '\r\n') : result);
console.log('добавлено ключей:', Object.keys(spec.keys).length, `× ${languages.length} языков`);
