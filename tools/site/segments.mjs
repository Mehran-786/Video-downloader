// Finds the translatable pieces of a finished English page, so other languages can be built from it.
// Tags inside a sentence become short tokens: *bold*, `code`, [1]link[/1].
const BLOCK = /<(p|li|td|th|h[1-6])\b((?:"[^"]*"|[^">])*)>((?:[^<]|<\/?(?:strong|b|code|a|em|time|br)\b(?:"[^"]*"|[^">])*>)*)<\/\1>/g;
const SKIP = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/g;
const ATTRS = /\b(placeholder|aria-label|title|alt)="([^"]*)"/g;
const LANGS = /^(English|Español|Português|Deutsch|Français|Italiano?|downsocial|\.net|Threads|Facebook|Instagram|TikTok|YouTube|Snapchat)$/;
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const needs = (s) => /\p{L}{2,}/u.test(s.replace(/`[^`]*`/g, '').replace(/\[\/?\d+\]/g, '').replace(/&\w+;/g, '')) && !LANGS.test(s);

export function mapSegments(html, fn) {
  const kept = [];
  const hold = (s) => `\u0001${kept.push(s) - 1}\u0002`;
  const attrs = (t) => t.replace(ATTRS, (x, n, v) => (needs(v) ? `${n}="${fn(v)}"` : x));
  let h = html.replace(SKIP, hold);
  h = h.replace(BLOCK, (all, tag, at, inner) => {
    const lead = inner.match(/^\s*/)[0], tail = inner.match(/\s*$/)[0];
    const links = [];
    let t = norm(inner)
      .replace(/<code>([\s\S]*?)<\/code>/g, '`$1`').replace(/<\/?(?:strong|b)\b[^>]*>/g, '*')
      .replace(/<(a|em|time|br)\b[^>]*>|<\/(?:a|em|time)>/g, (x) => {
        if (x[1] !== '/') { links.push([x, x.startsWith('<br')]); return `[${links.length}]`; }
        return '[/]';
      });
    if (!needs(t)) return hold(all);
    // One link or bold around the whole text is not part of the sentence
    let wrap = ['', ''];
    const w = t.match(/^\[1\]([^[\]]*)\[\/\]$/);
    if (w) { t = w[1]; wrap = [links[0][0], links[0][0].startsWith('<a') ? '</a>' : `</${links[0][0].match(/\w+/)[0]}>`]; }
    let open = false;
    const stack = [];
    const r = fn(t).replace(/`([^`]*)`/g, '<code>$1</code>').replace(/\*/g, () => ((open = !open) ? '<strong>' : '</strong>'))
      .replace(/\[(\d+)\]/g, (_, n) => { const l = links[n - 1]; if (!l[1]) stack.push(l[0].match(/\w+/)[0]); return attrs(l[0]); })
      .replace(/\[\/\]/g, () => `</${stack.pop()}>`);
    return hold(`<${tag}${attrs(at)}>${lead}${wrap[0]}${r}${wrap[1]}${tail}</${tag}>`);
  });
  h = h.replace(/<((?:"[^"]*"|'[^']*'|[^"'>])*)>|([^<]+)/g, (x, tag, text) => {
    if (tag !== undefined) return `<${attrs(tag)}>`;
    return text.split(/(\u0001\d+\u0002)/).map((p) => (p[0] === '\u0001' || !needs(norm(p)) ? p : p.match(/^\s*/)[0] + fn(norm(p)) + p.match(/\s*$/)[0])).join('');
  });
  while (/\u0001\d+\u0002/.test(h)) h = h.replace(/\u0001(\d+)\u0002/g, (_, n) => kept[n]);
  return h;
}
