// Builds page heads, tool pages, sitemaps, robots and llms files.
//   node tools/site/build.mjs                 update everything in frontend/
//   node tools/site/build.mjs --tool tiktok   also write a stand-alone site to dist/tiktok
//   add --domain example.com to preview a domain without editing domains.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tools, contact, UPDATED } from './content.mjs';
import { hooks } from './hooks.mjs';
import { LANGS, OG_LOCALE, dictOf, jsText, translate, setCatalog, unesc } from './i18n.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const WEB = path.join(ROOT, 'frontend');
const cfg = JSON.parse(fs.readFileSync(path.join(HERE, 'domains.json'), 'utf8'));
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : ''; };
const only = arg('--tool');
if (only && (!tools[only] || only === 'main')) throw new Error(`Unknown tool "${only}"`);
if (only && arg('--domain')) cfg.tools[only] = arg('--domain');

for (const k in hooks) Object.assign(tools[k].home, hooks[k]);

const clean = (d) => d.replace(/^https?:\/\//, '').replace(/\/+$/, '');
const MAIN = `https://${clean(cfg.main)}`;
const KEYS = ['main', 'universal', 'youtube', 'tiktok', 'instagram', 'facebook', 'snapchat', 'threads', 'private'];
const dirOf = (k) => (k === 'main' ? '' : `${k}-downloader/`);
const domainOf = (k) => (k === 'main' ? clean(cfg.main) : clean(cfg.tools[k] || ''));
const siteUrl = (k) => (domainOf(k) ? `https://${domainOf(k)}/` : `${MAIN}/${dirOf(k)}`);
const SUB = ['features', 'how-it-works', 'about', 'contact', 'privacy', 'terms'];
const pagesOf = (k) => (k === 'private' ? [] : SUB.filter((p) => p === 'contact' || tools[k].pages[p]));
const navName = { features: 'Features', 'how-it-works': 'How It Works', about: 'About', contact: 'Contact', privacy: 'Privacy Policy', terms: 'Terms of Service' };

const read = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const write = (f, s) => {
  if (fs.existsSync(f) && read(f) === s) return;
  fs.mkdirSync(path.dirname(f), { recursive: true });
  // Windows can lock a file for a moment (antivirus, editor), so retry briefly
  for (let n = 0; ; n++) {
    try { return fs.writeFileSync(f, s); } catch (e) {
      if (n === 20) throw e;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
    }
  }
};
const esc = (s) => s.replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (s) => esc(s).replace(/"/g, '&quot;');
const plain = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();

// Link from one tool's page to another tool's home
const toolHref = (from, to) => (domainOf(to) && to !== 'main' && from !== to ? siteUrl(to) : from === to ? './' : (from === 'main' ? '' : '../') + dirOf(to) || './');

function md(src, from) {
  const inline = (s) => esc(s)
    .replace(/\{\{link:(\w+)\}\}/g, (_, k) => `<a href="${toolHref(from, k)}">${tools[k].label}</a>`)
    .replace(/\{\{hub\}\}/g, toolHref(from, 'main'))
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  const out = []; let list = [], rows = [];
  const flush = () => {
    if (list.length) out.push(`<ul>\n${list.map((l) => `  <li>${inline(l)}</li>`).join('\n')}\n</ul>`);
    if (rows.length) {
      const cells = rows.map((r) => r.slice(1, -1).split('|').map((c) => inline(c.trim())));
      out.push(`<div class="seo-table-container"><table class="seo-table">\n<thead><tr>${cells[0].map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>\n<tbody>\n${cells.slice(1).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('\n')}\n</tbody></table></div>`);
    }
    list = []; rows = [];
  };
  for (const line of src.trim().split('\n').map((l) => l.trim())) {
    if (line.startsWith('- ')) { if (rows.length) flush(); list.push(line.slice(2)); continue; }
    if (line.startsWith('|')) { if (list.length) flush(); rows.push(line); continue; }
    flush();
    if (!line) continue;
    const h = line.match(/^(#{2,3}) (.*)/);
    out.push(h ? `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>` : `<p>${inline(line)}</p>`);
  }
  flush();
  return out.join('\n');
}

const langDir = (l) => (l === 'en' ? '' : `${l}/`);
// tr turns English page text into the page language. alts lists the languages this page exists in.
function head(k, page, faq, lang = 'en', tr = (x) => x, alts = ['en']) {
  const t = tools[k], home = page === 'index';
  const src = home ? t.home : page === 'contact' ? contact : t.pages[page];
  const p = { title: tr(src.title), desc: tr(src.desc) };
  const at = (l) => (domainOf(k) ? `${siteUrl(k)}${langDir(l)}` : `${MAIN}/${langDir(l)}${dirOf(k)}`);
  const canon = (l) => (page === 'contact' && !domainOf(k) ? `${MAIN}/${langDir(l)}contact.html` : home ? at(l) : `${at(l)}${page}.html`);
  const hub = `${MAIN}/${langDir(lang)}`;
  const base = at(lang), url = home ? base : `${base}${page}.html`;
  // Contact text is shared, so on one domain only the main copy is canonical
  const canonical = canon(lang);
  const up = (lang === 'en' ? '' : '../') + (k === 'main' ? '' : '../shared/');
  const img = `${siteUrl(k)}og-image.jpg`;
  const org = `${MAIN}/#organization`, siteId = domainOf(k) ? `${base}#website` : `${MAIN}/#website`;
  const crumbs = [];
  if (k !== 'main' && !domainOf(k)) crumbs.push([tr('Home'), hub]);
  crumbs.push([tr(k === 'main' ? 'Home' : t.label), base]);
  if (!home) crumbs.push([tr(navName[page]), url]);
  const type = { about: 'AboutPage', contact: 'ContactPage' }[page] || 'WebPage';
  const graph = [
    { '@type': type, '@id': `${canonical}#webpage`, url: canonical, name: p.title, description: p.desc, inLanguage: lang, dateModified: UPDATED, isPartOf: { '@id': siteId }, publisher: { '@id': org }, primaryImageOfPage: { '@type': 'ImageObject', url: img } },
    { '@type': 'WebSite', '@id': siteId, url: domainOf(k) ? base : `${MAIN}/`, name: domainOf(k) && k !== 'main' ? `downsocial ${t.label}` : 'downsocial', publisher: { '@id': org } },
    { '@type': 'Organization', '@id': org, name: 'downsocial', url: `${MAIN}/`, logo: { '@type': 'ImageObject', url: `${MAIN}/shared/icon.webp` }, contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'downsocial.net@gmail.com' } },
  ];
  if (crumbs.length > 1) {
    graph[0].breadcrumb = { '@id': `${canonical}#breadcrumbs` };
    graph.push({ '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumbs`, itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
  }
  if (home) {
    graph[0].mainEntity = { '@id': `${base}#app` };
    graph.push({ '@type': 'WebApplication', '@id': `${base}#app`, name: k === 'main' ? 'downsocial' : `downsocial ${tr(t.label)}`, url: base, description: p.desc, applicationCategory: 'MultimediaApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': org } });
    if (faq.length) graph.push({ '@type': 'FAQPage', '@id': `${base}#faq`, mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  }
  const verify = (home && cfg.googleVerification ? `    <meta name="google-site-verification" content="${attr(cfg.googleVerification)}">\n` : '')
    + (home && cfg.bingVerification ? `    <meta name="msvalidate.01" content="${attr(cfg.bingVerification)}">\n` : '');
  return `<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(p.title)}</title>
    <meta name="description" content="${attr(p.desc)}">
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
    <meta name="theme-color" content="#0a0e27">
${verify}    <link rel="canonical" href="${canonical}">
${alts.length > 1 ? [...alts.map((l) => [l, canon(l)]), ['x-default', canon('en')]].map(([l, u]) => `    <link rel="alternate" hreflang="${l}" href="${u}">`).join('\n') + '\n' : ''}    <link rel="icon" type="image/webp" href="${up}icon-nav.webp">
    <link rel="apple-touch-icon" href="${up}icon-nav.webp">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="${OG_LOCALE[lang]}">
    <meta property="og:site_name" content="downsocial">
    <meta property="og:title" content="${attr(p.title)}">
    <meta property="og:description" content="${attr(p.desc)}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${img}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${attr(k === 'main' ? 'downsocial video downloader' : `downsocial ${t.label}`)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${attr(p.title)}">
    <meta name="twitter:description" content="${attr(p.desc)}">
    <meta name="twitter:image" content="${img}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;600;700;800&display=swap">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
    <link rel="stylesheet" href="${up}style.css">
    <script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1).replace(/</g, '\\u003c')}
    </script>
    <script>
        document.documentElement.setAttribute('data-theme', localStorage.getItem('siteTheme') || 'dark');${lang === 'en' ? '' : `\n        window.I18N = ${JSON.stringify(jsText(lang)).replace(/</g, '\\u003c')};`}
    </script>
`;
}

const PILL = [['threads', 'th-pill', 'Threads'], ['facebook', 'fb-pill', 'Facebook'], ['instagram', 'ig-pill', 'Instagram'], ['tiktok', 'tt-pill', 'TikTok'], ['youtube', 'yt-pill', 'YouTube'], ['snapchat', 'snap-pill', 'Snapchat'], ['universal', '', 'Universal'], ['private', '', 'Private']];
function footer(k) {
  const rel = k === 'private' ? '../' : '';
  const links = pagesOf(k === 'private' ? 'main' : k);
  return `<!-- Global Other Tools Section -->
<div class="footer-tools-section">
    <div class="footer-tools-title"><i class="fas fa-th"></i> Explore Our Free Media Downloaders</div>
    <div class="footer-tools-grid">
${PILL.map(([to, c, n]) => `        <a href="${toolHref(k, to)}" class="tool-pill ${c}${to === k ? ' active' : ''}"><i class="${tools[to].icon}"></i> <span>${n}</span></a>`).join('\n')}
    </div>
</div>

<footer class="main-footer">
    <div class="footer-links">
        <a href="${k === 'private' ? '../' : './'}" class="footer-btn" data-nav="home">Home</a>
${links.map((p) => `        <a href="${rel}${p}.html" class="footer-btn">${navName[p]}</a>`).join('\n')}
    </div>
    <div class="footer-copyright">
        &copy; 2026 downsocial.net. All rights reserved. ${esc(tools[k].legal || 'All product names and logos belong to their respective owners.')}
    </div>
</footer>

<script src="${k === 'main' ? '' : '../shared/'}script.js"></script>
</body>
</html>
`;
}

const fixLinks = (html, k) => html
  .replace(/href="(?:\.\.\/)?(\w+)-downloader\/(?:index\.html)?"/g, (m, to) => (tools[to] ? `href="${toolHref(k, to)}"` : m))
  .replace(/href="\.\.\/index\.html"/g, 'href="../"')
  .replace(/href="index\.html"/g, 'href="./"')
  .replace(/(<a [^>]*class="[^"]*orbit-item[^"]*"[^>]*)(title="([^"]+)")(?! aria-label)/g, '$1$2 aria-label="$3"');

const cutBody = (h) => h.slice(h.indexOf('<body'));
const between = (h, a, b, fresh, what) => {
  const i = h.indexOf(a), j = h.indexOf(b, i);
  if (i < 0 || j < 0) throw new Error(`${what}: section not found (${a})`);
  return h.slice(0, i) + fresh + h.slice(j);
};

function buildHome(k) {
  const file = path.join(WEB, dirOf(k), 'index.html');
  const src = read(file), t = tools[k], hm = t.home;
  // Keep page-only <style> blocks (the private tool has one)
  const styles = (src.slice(0, src.indexOf('<body')).match(/<style[\s\S]*?<\/style>/g) || []).join('\n');
  let b = cutBody(src).replace(/^<body[^>]*>/, `<body data-tool="${k}" data-page="index">`);
  b = b.replace(/<p class="tagline">[\s\S]*?<\/p>/, `<p class="tagline">${esc(hm.tagline)}</p>`);
  b = b.replace(/(<div class="notif-info">\s*<h5>)[\s\S]*?(<\/h5>)/g, `$1${esc(hm.notif[0])}$2`)
       .replace(/(<div class="notif-content">)[\s\S]*?(<\/div>)/g, `$1<p>${esc(hm.notif[1])}</p>$2`);
  if (hm.features) {
    b = between(b, '<div class="features-container"', '<div class="bottom-wrapper">', `<div class="features-container" id="featuresContainer" style="margin-top: 20px;">
${hm.features.map(([icon, title, desc, bt, p1, p2]) => `        <div class="feature-box expandable-box">
            <i class="${icon}"></i>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
            <div class="more-details-btn"><span class="more-details-text">More Details</span> <i class="fas fa-chevron-down"></i></div>
            <div class="blog-content">
                <h4>${esc(bt)}</h4>
                <p>${esc(p1)}</p>
                <p>${esc(p2)}</p>
            </div>
        </div>`).join('\n')}
    </div>
</div>

`, k);
  }
  if (hm.faq) {
    b = between(b, '<div class="faq-section"', '<div class="seo-article-wrapper"', `<div class="faq-section" id="faq">
        <h2 class="section-title">${esc(t.label === 'downsocial' ? 'Video Downloader' : t.label)}: Questions and Answers</h2>
        <div class="accordion">
${hm.faq.map(([q, a]) => `            <div class="accordion-item">
                <div class="accordion-header"><span>${esc(q)}</span><i class="fas fa-plus"></i></div>
                <div class="accordion-body"><p>${esc(a)}</p></div>
            </div>`).join('\n')}
        </div>
    </div>
</div>

`, k);
  }
  if (hm.article) {
    b = between(b, '<div class="seo-article-wrapper"', '<!-- Global Other Tools Section -->', `<div class="seo-article-wrapper">
<article class="seo-article" id="guide">
${md(hm.article, k)}
<p class="seo-updated">Last updated: <time datetime="${UPDATED}">December 27, 2026</time></p>
</article>
</div>

`, k);
  }
  let foot = footer(k);
  // The private tool works in the browser and has its own script
  if (k === 'private') foot = foot.replace('<script src=', () => read(path.join(HERE, 'bodies/private-script.html')) + '<script src=');
  b = b.slice(0, b.indexOf('<!-- Global Other Tools Section -->')) + foot;
  const faq = [...b.matchAll(/<div class="accordion-header">\s*<span>([\s\S]*?)<\/span>[\s\S]*?<div class="accordion-body">([\s\S]*?)<\/div>/g)].map((m) => [plain(m[1]).replace(/^Q\d+\.\s*/, ''), plain(m[2])]);
  write(file, `<!DOCTYPE html>\n<html lang="en">\n${head(k, 'index', faq)}${styles ? styles + '\n' : ''}</head>\n${fixLinks(b, k)}`);
}

const shell = read(path.join(HERE, 'shell.html'));
function buildPage(k, page) {
  const t = tools[k], p = page === 'contact' ? contact : t.pages[page];
  let nav = shell;
  if (k === 'main') nav = nav.replaceAll('../shared/', '').replaceAll('../', '');
  const side = pagesOf(k).map((x) => `        <li><a href="${x}.html"><span>${navName[x]}</span></a></li>`).join('\n');
  nav = fixLinks(nav, k).replace('<!--PAGES-->', side);
  let body;
  if (p.body) {
    body = `        <h1>${esc(p.h1)}</h1>
        <p class="article-intro">${esc(p.intro)}</p>
${md(p.body, k)}
        <p class="seo-updated">Last updated: <time datetime="${UPDATED}">December 27, 2026</time></p>`;
  } else body = read(path.join(HERE, 'bodies', `${k}-${page}.html`)).trim();
  const crumb = `        <nav class="page-crumbs" aria-label="Breadcrumb"><a href="./">${k === 'main' ? 'Home' : esc(t.label)}</a> <span aria-hidden="true">/</span> <span aria-current="page">${navName[page]}</span></nav>`;
  const cta = k === 'main' ? 'Open the video downloader' : `Open the ${t.label}`;
  write(path.join(WEB, dirOf(k), `${page}.html`), `<!DOCTYPE html>
<html lang="en">
${head(k, page, [])}</head>
<body data-tool="${k}" data-page="${page}">
${nav.trim()}

<main class="page-content-wrapper">
    <article class="article-container">
${crumb}
${body}
        <p class="page-cta"><a href="./">${esc(cta)}</a></p>
    </article>
</main>

${footer(k)}`);
}

const robots = (base) => `# Search engines and AI assistants may read every page.
User-agent: *
Allow: /

Sitemap: ${base}sitemap.xml
`;
const sitemap = (urls) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${UPDATED}</lastmod></url>`).join('\n')}
</urlset>
`;
// Only canonical URLs belong in a sitemap
const urlsOf = (k) => ['index', ...pagesOf(k)].filter((p) => p !== 'contact' || domainOf(k)).flatMap((p) => ready.get(`${k}/${p}`).map((l) =>
  `${domainOf(k) ? siteUrl(k) + langDir(l) : `${MAIN}/${langDir(l)}${dirOf(k)}`}${p === 'index' ? '' : `${p}.html`}`));

function llms(k) {
  const t = tools[k], b = siteUrl(k);
  const home = read(path.join(WEB, dirOf(k), 'index.html'));
  const faq = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].find((n) => n['@type'] === 'FAQPage');
  const links = [`- [${t.home.title}](${b}): ${t.home.desc}`, ...pagesOf(k).map((p) => `- [${navName[p]}](${b}${p}.html): ${(p === 'contact' ? contact : t.pages[p]).desc}`)];
  const others = KEYS.filter((x) => x !== k).map((x) => `- [${x === 'main' ? 'downsocial main site' : tools[x].label}](${siteUrl(x)})`);
  const intro = `# ${k === 'main' ? 'downsocial' : `downsocial ${t.label}`}\n\n> ${t.home.desc}\n\nLast updated: ${UPDATED}\n\n## Pages\n${links.join('\n')}\n\n## ${k === 'main' ? 'Dedicated tools' : 'Related sites'}\n${others.join('\n')}\n`;
  write(path.join(WEB, dirOf(k), 'llms.txt'), intro);
  write(path.join(WEB, dirOf(k), 'llms-full.txt'), `${intro}\n## Questions and answers\n${faq ? faq.mainEntity.map((q) => `\n### ${q.name}\n${q.acceptedAnswer.text}`).join('\n') : ''}\n`);
}

for (const k of KEYS) { buildHome(k); for (const p of pagesOf(k)) buildPage(k, p); }

/* ---- Other languages: made from the finished English pages ---- */
const PAGES = KEYS.flatMap((k) => ['index', ...pagesOf(k)].map((page) => ({ k, page, id: `${k}/${page}`, file: `${dirOf(k)}${page}.html` })));
const english = new Map();
for (const p of PAGES) {
  const h = read(path.join(WEB, p.file));
  const src = p.page === 'index' ? tools[p.k].home : p.page === 'contact' ? contact : tools[p.k].pages[p.page];
  english.set(p.id, { ...p, html: h, meta: [esc(src.title), esc(src.desc)] });
}
setCatalog([...english.values()], process.argv.includes('--extract'));
const ready = new Map(PAGES.map((p) => [p.id, ['en']]));
const done = {};
for (const lang of LANGS) {
  const missing = new Map();
  for (const p of english.values()) {
    const lack = translate(p, lang).missing;
    if (lack.length) missing.set(p.id, lack.length); else ready.get(p.id).push(lang);
  }
  done[lang] = PAGES.length - missing.size;
  if (process.argv.includes('--missing') && missing.size) console.log(lang, 'untranslated pieces:', Object.fromEntries(missing));
}
const byFile = new Map(PAGES.map((p) => [`/${p.file}`, p.id]));
// Rewrites a relative address of an English page for the copy in /xx/
function localUrl(u, p, lang) {
  if (/^(?:[a-z]+:|#|\/|$)/i.test(u)) return u;
  const abs = path.posix.join('/', path.posix.dirname(p.file), u);
  const id = byFile.get(abs.endsWith('/') ? `${abs}index.html` : abs);
  const target = id && ready.get(id).includes(lang) ? `/${lang}${abs}` : abs;
  const rel = path.posix.relative(path.posix.join('/', lang, path.posix.dirname(p.file)), target);
  return (rel || '.') + (target.endsWith('/') ? '/' : '');
}
// Language menu: same page in that language, else that tool's home, else that language's home
function langMenu(html, p, lang) {
  const here = path.posix.join('/', langDir(lang), path.posix.dirname(p.file));
  const flag = html.match(new RegExp(`data-lang="${lang}"><img src="([^"]+)"`));
  return html.replace(/<a href="[^"]*"( hreflang="(\w\w)" lang="\w\w" data-lang="\w\w")/g, (_, rest, l) => {
    const to = [p.id, `${p.k}/index`, 'main/index'].find((id) => ready.get(id).includes(l)) || p.id;
    const abs = ready.get(to).includes(l) ? path.posix.join('/', langDir(l), english.get(to).file) : `/${p.file}`;
    const rel = path.posix.relative(here, abs).replace(/(^|\/)index\.html$/, '$1') || './';
    return `<a href="${rel}"${rest}`;
  }).replace(/(<img src=")[^"]+(" class="lang-flag active-lang-flag")/g, (x, a, b) => (flag ? a + flag[1] + b : x));
}
const faqOf = (b) => [...b.matchAll(/<div class="accordion-header">\s*<span>([\s\S]*?)<\/span>[\s\S]*?<div class="accordion-body">([\s\S]*?)<\/div>/g)].map((m) => [plain(m[1]).replace(/^Q\d+\.\s*/, ''), plain(m[2])]);
for (const p of english.values()) {
  const alts = ready.get(p.id);
  for (const lang of ['en', ...LANGS]) {
    const file = path.join(WEB, langDir(lang), p.file);
    if (!alts.includes(lang)) { fs.rmSync(file, { force: true }); continue; }
    let body = cutBody(p.html);
    const styles = (p.html.slice(0, p.html.indexOf('<body')).match(/<style[\s\S]*?<\/style>/g) || []).join('\n');
    let tr = (x) => x;
    if (lang !== 'en') {
      const d = dictOf(lang);
      tr = (x) => unesc(d.get(esc(x)) ?? esc(x));
      body = translate(p, lang).body.replace(/\b(href|src)="([^"]*)"/g, (_, n, u) => `${n}="${localUrl(u, p, lang)}"`);
    }
    body = langMenu(body, p, lang);
    write(file, `<!DOCTYPE html>\n<html lang="${lang}">\n${head(p.k, p.page, p.page === 'index' ? faqOf(body) : [], lang, tr, alts)}${styles ? styles + '\n' : ''}</head>\n${body}`);
  }
}
for (const k of KEYS) llms(k);
write(path.join(WEB, 'robots.txt'), robots(`${MAIN}/`));
write(path.join(WEB, 'sitemap.xml'), sitemap(KEYS.filter((k) => k === 'main' || !domainOf(k)).flatMap(urlsOf)));

// Redirects: old file names, /index.html duplicates, and tools that moved to their own domain
const redirects = [];
for (const k of KEYS.slice(1).filter(domainOf)) redirects.push({ source: `/${dirOf(k)}:path*`, destination: `${siteUrl(k)}:path*`, permanent: true }, ...LANGS.map((l) => ({ source: `/${l}/${dirOf(k)}:path*`, destination: `${siteUrl(k)}${l}/:path*`, permanent: true })));
for (const k of ['facebook', 'instagram', 'tiktok', 'youtube', 'snapchat', 'threads']) redirects.push({ source: `/${k}-video-downloader.html`, destination: domainOf(k) ? siteUrl(k) : `/${dirOf(k)}`, permanent: true });
redirects.push({ source: '/index.html', destination: '/', permanent: true }, { source: '/:dir/index.html', destination: '/:dir/', permanent: true }, { source: '/:lang/:dir/index.html', destination: '/:lang/:dir/', permanent: true });
const vercel = JSON.stringify({ redirects }, null, 2) + '\n';

if (!arg('--domain')) {
  write(path.join(WEB, 'vercel.json'), vercel);
  write(path.join(ROOT, 'vercel.json'), vercel);
}

if (only) {
  if (!domainOf(only)) throw new Error(`Set a domain for "${only}" in tools/site/domains.json first`);
  const out = path.join(ROOT, 'dist', only);
  fs.rmSync(out, { recursive: true, force: true });
  fs.cpSync(path.join(WEB, dirOf(only)), out, { recursive: true });
  fs.cpSync(path.join(WEB, 'shared'), path.join(out, 'shared'), { recursive: true, filter: (s) => !/shared[\\/](locales|flags|assets)/.test(s) });
  fs.copyFileSync(path.join(WEB, 'shared/icon.webp'), path.join(out, 'shared/icon.webp'));
  // Every page of this tool, in every language, with links resolved for the new domain
  const own = `/${dirOf(only)}`;
  for (const p of PAGES.filter((x) => x.k === only)) {
    for (const l of ready.get(p.id)) {
      const from = path.posix.join('/', langDir(l), p.file), fromDir = path.posix.join('/', langDir(l));
      const html = read(path.join(WEB, from)).replace(/(<a [^>]*?class="nav-brand"[^>]*?)href="[^"]*"/g, '$1href="./"').replace(/<a href="[^"]*"( class="nav-brand")/g, '<a href="./"$1')
        .replace(/\b(href|src)="([^"]*)"/g, (x, n, u) => {
          if (/^(?:[a-z]+:|#|\/|$)/i.test(u) || u === './') return x;
          const abs = path.posix.join('/', path.posix.dirname(from), u);
          const mine = abs.match(new RegExp(`^/(?:(${LANGS.join('|')})/)?${dirOf(only)}(.*)$`));
          const to = abs.startsWith('/shared/') ? abs : mine ? `/${mine[1] ? `${mine[1]}/` : ''}${mine[2]}` : '';
          if (!to) return `${n}="${MAIN}${abs}"`;
          return `${n}="${path.posix.relative(fromDir, to) || '.'}${to.endsWith('/') ? '/' : ''}"`;
        });
      write(path.join(out, langDir(l), `${p.page}.html`), html);
    }
  }
  write(path.join(out, 'robots.txt'), robots(siteUrl(only)));
  write(path.join(out, 'sitemap.xml'), sitemap(urlsOf(only)));
  console.log(`Stand-alone site written to dist/${only} for ${siteUrl(only)}`);
}
console.log(`Built ${KEYS.length} tools, ${PAGES.length} English pages. Translated pages: ${LANGS.map((l) => `${l} ${done[l]}/${PAGES.length}`).join(', ')}`);
