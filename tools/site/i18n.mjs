// Translations live in i18n/<lang>/<page>.txt. Line N there translates line N of i18n/en/<page>.txt.
// A page is published in a language only when every line it needs is translated.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mapSegments } from './segments.mjs';

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'i18n');
export const LANGS = ['es', 'pt', 'de', 'fr', 'it'];
export const OG_LOCALE = { en: 'en_US', es: 'es_ES', pt: 'pt_BR', de: 'de_DE', fr: 'fr_FR', it: 'it_IT' };
export const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

const lines = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n') : null);
const bodyOf = (h) => h.slice(h.indexOf('<body'));
const cache = {};

// Tokens must survive translation: links, bold and code
const tokens = (s) => [...(s.match(/`[^`]*`|\[\d+\]|\[\/\]/g) || [])].sort().join() + (s.match(/\*/g) || []).length;

export function dictOf(lang) {
  if (cache[lang]) return cache[lang];
  const d = new Map();
  for (const f of fs.readdirSync(path.join(DIR, 'en'))) {
    const en = lines(path.join(DIR, 'en', f)), tr = lines(path.join(DIR, lang, f));
    if (!tr) continue;
    if (tr.length !== en.length) { console.warn(`! ${lang}/${f}: ${tr.length} lines, English has ${en.length}. File skipped.`); continue; }
    en.forEach((s, i) => {
      if (!tr[i].trim()) return;
      if (tokens(s) !== tokens(tr[i])) { console.warn(`! ${lang}/${f}:${i + 1} markers differ: ${tr[i].slice(0, 80)}`); return; }
      d.set(s, tr[i].trim());
    });
  }
  return (cache[lang] = d);
}

export function translate(p, lang) {
  const d = dictOf(lang), missing = p.meta.filter((m) => !d.has(m));
  const body = mapSegments(bodyOf(p.html), (s) => { if (!d.has(s)) missing.push(s); return d.get(s) ?? s; });
  return { body, missing };
}

export function jsText(lang) {
  const d = dictOf(lang);
  return Object.fromEntries(lines(path.join(DIR, 'en', 'js.txt')).filter((s) => d.has(s)).map((s) => [s, d.get(s)].map((x) => x.replaceAll('\\n', '\n'))));
}

// --extract rewrites the English lists. Existing lines keep their place; new ones go to the end of their page.
export function setCatalog(pages, extract) {
  if (!extract) return;
  fs.mkdirSync(path.join(DIR, 'en'), { recursive: true });
  const known = new Set(fs.readdirSync(path.join(DIR, 'en')).flatMap((f) => lines(path.join(DIR, 'en', f))));
  for (const p of pages) {
    const fresh = [];
    const add = (s) => { if (!known.has(s)) { known.add(s); fresh.push(s); } return s; };
    p.meta.forEach(add); mapSegments(bodyOf(p.html), add);
    if (fresh.length) fs.appendFileSync(path.join(DIR, 'en', `${p.id.replace('/', '-')}.txt`), fresh.join('\n') + '\n');
  }
}
