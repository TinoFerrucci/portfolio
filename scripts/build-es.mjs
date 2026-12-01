#!/usr/bin/env node
// Builds the static Spanish page (es/index.html) and the bilingual sitemap.xml.
//
// GitHub Pages serves this repository as plain static files: there is no CI
// build step, so the generated page is committed. index.html stays the single
// English source and assets/js/app.js stays the single source for the Spanish
// strings; this script only projects both into a second URL.
//
// Zero dependencies, Node 24, ES module. Run from anywhere:
//   node scripts/build-es.mjs
//
// The translation pass mirrors applyLang() in assets/js/app.js:
//   - [data-i18n]      -> el.innerHTML = t(key)     (value is plain text)
//   - [data-i18n-html] -> el.innerHTML = t(key)     (value is an HTML fragment)
//   - [data-i18n-attr] -> el.setAttribute(attr, t(key)) for "attr:key; attr:key"
// A [data-i18n] value is text: any markup it contains must render literally.
// The catalog still relies on <br> and character entities (&ndash;, &middot;),
// which innerHTML would decode, so those pass through and every other < and > is
// escaped. [data-i18n-html] values are trusted fragments and are inserted raw.
// Attribute values are escaped only where HTML serialization requires it
// (& and ").

import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const EN_URL = 'https://constantinoferrucci.com.ar/';
const ES_URL = 'https://constantinoferrucci.com.ar/es/';

const SOURCE_HTML = join(ROOT, 'index.html');
const SOURCE_APP = join(ROOT, 'assets', 'js', 'app.js');
const OUT_DIR = join(ROOT, 'es');
const OUT_HTML = join(OUT_DIR, 'index.html');
const OUT_SITEMAP = join(ROOT, 'sitemap.xml');

const VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

// Attributes whose value is a URL (or a URL list) and must be rebased for /es/.
const URL_ATTRS = new Set(['href', 'src', 'poster', 'action', 'data-src']);
const URL_LIST_ATTRS = new Set(['srcset', 'imagesrcset']);

// ---------------------------------------------------------------------------
// Read sources
// ---------------------------------------------------------------------------

function readSource(path) {
  try {
    return readFileSync(path, 'utf8');
  } catch (err) {
    fail(`cannot read ${path}: ${err.message}`);
  }
}

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

const sourceHtml = readSource(SOURCE_HTML);
const sourceApp = readSource(SOURCE_APP);

// ---------------------------------------------------------------------------
// Extract the ES dictionary literal from app.js without executing the rest.
// We locate the `es:` member of the `I18N` object and brace-scan its literal,
// skipping strings and comments, then evaluate only that object literal.
// ---------------------------------------------------------------------------

function findEsLiteral(src) {
  const i18nStart = src.indexOf('const I18N');
  if (i18nStart === -1) fail('app.js: could not find `const I18N`');
  const esMatch = /\n[ \t]*es\s*:\s*\{/.exec(src.slice(i18nStart));
  if (!esMatch) fail('app.js: could not find the `es:` dictionary inside I18N');
  const brace = i18nStart + esMatch.index + esMatch[0].length - 1;
  const literal = scanBalancedObject(src, brace);
  return literal;
}

function scanBalancedObject(src, openBrace) {
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = openBrace; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (c === '\\') { escaped = true; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') { quote = c; continue; }
    if (c === '/' && src[i + 1] === '/') { i = src.indexOf('\n', i); if (i === -1) break; continue; }
    if (c === '/' && src[i + 1] === '*') { i = src.indexOf('*/', i + 2); if (i === -1) break; i += 1; continue; }
    if (c === '{') depth += 1;
    else if (c === '}') {
      depth -= 1;
      if (depth === 0) return src.slice(openBrace, i + 1);
    }
  }
  return fail('app.js: unbalanced ES dictionary literal');
}

let es = {};
try {
  // `new Function` keeps the literal scoped: nothing else from app.js runs.
  es = new Function(`"use strict"; return (${findEsLiteral(sourceApp)});`)();
} catch (err) {
  fail(`could not evaluate the ES dictionary literal: ${err.message}`);
}
if (!es || typeof es !== 'object') fail('ES dictionary did not evaluate to an object');

// ---------------------------------------------------------------------------
// Minimal HTML tag helpers. Tags are edited in place so everything that does
// not need a change stays byte-identical to index.html.
// ---------------------------------------------------------------------------

function findTagEnd(s, start) {
  let quote = null;
  for (let i = start + 1; i < s.length; i++) {
    const c = s[i];
    if (quote) { if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === '>') return i;
  }
  return -1;
}

function parseTag(tag) {
  const m = /^<\s*(\/?)\s*([a-zA-Z][^\s/>]*)/.exec(tag);
  if (!m) return null;
  return {
    closing: m[1] === '/',
    name: m[2].toLowerCase(),
    selfClosing: /\/\s*>$/.test(tag),
  };
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getAttr(tag, name) {
  const re = new RegExp(`\\s${escapeRegExp(name)}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
  const m = re.exec(tag);
  if (!m) return null;
  return m[1] !== undefined ? m[1] : m[2];
}

function hasAttr(tag, name) {
  return new RegExp(`\\s${escapeRegExp(name)}(?=[\\s=/>])`, 'i').test(tag);
}

function escapeAttrValue(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function setAttr(tag, name, value) {
  const escaped = escapeAttrValue(value);
  const re = new RegExp(`(\\s${escapeRegExp(name)}\\s*=\\s*)(?:"[^"]*"|'[^']*')`, 'i');
  if (re.test(tag)) return tag.replace(re, (_all, prefix) => `${prefix}"${escaped}"`);
  const end = /(\/?>)$/.exec(tag);
  if (!end) return tag;
  return `${tag.slice(0, end.index)} ${name}="${escaped}"${tag.slice(end.index)}`;
}

// ---------------------------------------------------------------------------
// URL rebasing: /es/ is one directory below the site root, so every relative
// URL must gain one "../". Fragment-only and scheme/root-absolute URLs stay.
// ---------------------------------------------------------------------------

function isRelativeUrl(url) {
  if (!url) return false;
  if (url.startsWith('#') || url.startsWith('/') || url.startsWith('//')) return false;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(url)) return false;
  return true;
}

function rebaseRelative(url) {
  if (!isRelativeUrl(url)) return url;
  return `../${url.replace(/^\.\//, '')}`;
}

function rebaseSrcset(value) {
  return value
    .split(',')
    .map((candidate) => {
      const trimmed = candidate.trim();
      if (!trimmed) return trimmed;
      const [url, ...descriptor] = trimmed.split(/\s+/);
      return [rebaseRelative(url), ...descriptor].join(' ');
    })
    .join(', ');
}

function rewriteUrlsInTag(tag) {
  let out = tag;
  for (const attr of URL_ATTRS) {
    const value = getAttr(out, attr);
    if (value !== null) {
      const rebased = rebaseRelative(value);
      if (rebased !== value) out = setAttr(out, attr, rebased);
    }
  }
  for (const attr of URL_LIST_ATTRS) {
    const value = getAttr(out, attr);
    if (value !== null) {
      const rebased = rebaseSrcset(value);
      if (rebased !== value) out = setAttr(out, attr, rebased);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Collect every i18n key index.html references, then validate against ES.
// ---------------------------------------------------------------------------

function collectKeys(html) {
  const keys = new Set();
  const attrBindings = [];
  const pattern = /\bdata-i18n(?:-html|-attr)?\s*=\s*"([^"]*)"/g;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    const raw = match[1];
    if (/\bdata-i18n-attr\b/.test(match[0])) {
      for (const pair of raw.split(';')) {
        const [attr, key] = pair.split(':');
        if (attr && attr.trim() && key && key.trim()) {
          keys.add(key.trim());
          attrBindings.push({ attr: attr.trim(), key: key.trim() });
        }
      }
    } else {
      keys.add(raw.trim());
    }
  }
  return { keys, attrBindings };
}

const { keys: usedKeys } = collectKeys(sourceHtml);
const missingKeys = [...usedKeys].filter((key) => !(key in es));
if (missingKeys.length > 0) {
  console.error(`ERROR: ${missingKeys.length} key(s) used in index.html are missing from the ES dictionary:`);
  for (const key of missingKeys) console.error(`  - ${key}`);
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Translation pass over the document body/head.
// ---------------------------------------------------------------------------

function findMatchingClose(html, from, name) {
  let depth = 1;
  let i = from;
  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt === -1) return null;
    if (html.startsWith('<!--', lt)) {
      const end = html.indexOf('-->', lt + 4);
      if (end === -1) return null;
      i = end + 3;
      continue;
    }
    const gt = findTagEnd(html, lt);
    if (gt === -1) return null;
    const tag = html.slice(lt, gt + 1);
    const parsed = parseTag(tag);
    i = gt + 1;
    if (!parsed || parsed.name !== name) continue;
    if (parsed.closing) {
      depth -= 1;
      if (depth === 0) return { start: lt, end: gt + 1 };
    } else if (!parsed.selfClosing && !VOID_TAGS.has(parsed.name)) {
      depth += 1;
    }
  }
  return null;
}

function translateDocument(html) {
  let out = '';
  let i = 0;
  let textNodes = 0;
  let attrBindings = 0;
  const nested = [];

  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt === -1) { out += html.slice(i); break; }
    out += html.slice(i, lt);

    if (html.startsWith('<!--', lt)) {
      const end = html.indexOf('-->', lt + 4);
      if (end === -1) { out += html.slice(lt); break; }
      out += html.slice(lt, end + 3);
      i = end + 3;
      continue;
    }

    const gt = findTagEnd(html, lt);
    if (gt === -1) { out += html.slice(lt); break; }
    const rawTag = html.slice(lt, gt + 1);
    const parsed = parseTag(rawTag);

    if (!parsed || parsed.closing) { out += rawTag; i = gt + 1; continue; }

    // Attribute bindings + relative URL rebasing apply to every start tag.
    let tag = rewriteUrlsInTag(rawTag);
    const attrSpec = getAttr(tag, 'data-i18n-attr');
    if (attrSpec) {
      for (const pair of attrSpec.split(';')) {
        const [attr, key] = pair.split(':');
        if (!attr || !attr.trim() || !key || !key.trim()) continue;
        tag = setAttr(tag, attr.trim(), es[key.trim()]);
        attrBindings += 1;
      }
    }

    const htmlKey = getAttr(tag, 'data-i18n-html');
    const textKey = getAttr(tag, 'data-i18n');

    // Script and style bodies are raw text, not markup: copy them verbatim so a
    // stray "<" inside JS or CSS cannot be mistaken for a tag.
    if (parsed.name === 'script' || parsed.name === 'style') {
      const closeRe = new RegExp(`</${parsed.name}\\s*>`, 'i');
      const cm = closeRe.exec(html.slice(gt + 1));
      if (cm) {
        const end = gt + 1 + cm.index + cm[0].length;
        out += tag + html.slice(gt + 1, end);
        i = end;
        continue;
      }
    }

    if (parsed.selfClosing || VOID_TAGS.has(parsed.name) || (!htmlKey && !textKey)) {
      out += tag;
      i = gt + 1;
      continue;
    }

    const key = htmlKey || textKey;
    const close = findMatchingClose(html, gt + 1, parsed.name);
    if (!close) {
      out += tag;
      i = gt + 1;
      continue;
    }

    // A content-replacing element drops its children, exactly like innerHTML.
    // Any i18n binding inside it would silently disappear; report that instead.
    const inner = html.slice(gt + 1, close.start);
    if (/\bdata-i18n(?:-html)?\s*=/.test(inner)) nested.push(key);

    // [data-i18n-html] is a trusted fragment inserted raw; [data-i18n] is text,
    // so only <br> and character entities pass through and any other markup is
    // escaped into literal text.
    const value = htmlKey ? es[key] : textBindingValue(es[key]);
    out += `${tag}${value}${html.slice(close.start, close.end)}`;
    textNodes += 1;
    i = close.end;
  }

  return { html: out, textNodes, attrBindings, nested };
}

// ---------------------------------------------------------------------------
// Head: lang, canonical, og:*, hreflang alternates, meta copy.
// ---------------------------------------------------------------------------

function stripHreflangLinks(html) {
  return html.replace(/[ \t]*<link\b[^>]*\bhreflang\s*=[^>]*>[ \t]*\r?\n?/gi, '');
}

function setCanonical(html) {
  const re = /<link\b[^>]*\brel\s*=\s*"canonical"[^>]*>/i;
  const match = re.exec(html);
  if (!match) fail('index.html: no <link rel="canonical"> to point at /es/');
  const tag = setAttr(match[0], 'href', ES_URL);
  return html.replace(re, () => tag);
}

function setMeta(html, attr, name, value) {
  const re = new RegExp(`<meta\\b[^>]*\\b${attr}\\s*=\\s*"${escapeRegExp(name)}"[^>]*>`, 'i');
  const match = re.exec(html);
  if (!match) return html;
  const tag = setAttr(match[0], 'content', value);
  return html.replace(re, () => tag);
}

function insertHreflang(html) {
  const block = [
    `    <link rel="alternate" hreflang="en" href="${EN_URL}">`,
    `    <link rel="alternate" hreflang="es" href="${ES_URL}">`,
    `    <link rel="alternate" hreflang="x-default" href="${EN_URL}">`,
  ].join('\n');
  const re = /(<link\b[^>]*\brel\s*=\s*"canonical"[^>]*>[ \t]*\r?\n)/i;
  if (re.test(html)) return html.replace(re, (_all, line) => `${line}${block}\n`);
  return html.replace(/<\/head>/i, `${block}\n</head>`);
}

function escapeText(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// A [data-i18n] value is inserted as text. Only <br> (any case, optional slash)
// and character entities are allowed to reach the parser as markup; every other
// angle bracket becomes a literal. A private-use sentinel protects <br> while
// the bare < and > are escaped.
function textBindingValue(value) {
  const BR = '\uE000';
  return value
    .replace(/<br\s*\/?>/gi, BR)
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .split(BR)
    .join('<br>');
}

// A meta.* key is only used when the dictionary actually ships it. Nothing is
// invented: unresolved head strings are reported instead of translated.
const HEAD_FIELDS = [
  {
    label: '<title>',
    keys: ['meta.title'],
    apply: (html, value) => html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeText(value)}</title>`),
  },
  {
    label: 'meta description',
    keys: ['meta.description'],
    apply: (html, value) => setMeta(html, 'name', 'description', value),
  },
  {
    label: 'og:title',
    keys: ['meta.og_title', 'meta.title'],
    apply: (html, value) => setMeta(html, 'property', 'og:title', value),
  },
  {
    label: 'og:description',
    keys: ['meta.og_description', 'meta.description'],
    apply: (html, value) => setMeta(html, 'property', 'og:description', value),
  },
  {
    label: 'twitter:title',
    keys: ['meta.twitter_title', 'meta.title'],
    apply: (html, value) => setMeta(html, 'name', 'twitter:title', value),
  },
  {
    label: 'twitter:description',
    keys: ['meta.twitter_description', 'meta.description'],
    apply: (html, value) => setMeta(html, 'name', 'twitter:description', value),
  },
  {
    label: 'og:image:alt',
    keys: ['meta.og_image_alt'],
    apply: (html, value) => setMeta(html, 'property', 'og:image:alt', value),
  },
];

function applyHeadTranslations(html, warnings) {
  let out = html;
  for (const field of HEAD_FIELDS) {
    const key = field.keys.find((candidate) => candidate in es);
    if (key) out = field.apply(out, es[key]);
    else warnings.push(field.label);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Structured data: index.html ships an @graph (ProfilePage + WebSite + Person).
// The Spanish page reuses the same graph but points its ProfilePage at /es/.
// Only that node changes; WebSite and Person stay identical (shared @ids).
// ---------------------------------------------------------------------------

const ES_PROFILE_ID = `${ES_URL}#profilepage`;

function localizeJsonLd(html, esTitle) {
  const re = /(<script\b[^>]*\btype\s*=\s*"application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/i;
  const match = re.exec(html);
  if (!match) return fail('index.html: no <script type="application/ld+json"> to localize');

  let data;
  try {
    data = JSON.parse(match[2]);
  } catch (err) {
    return fail(`index.html: JSON-LD does not parse: ${err.message}`);
  }

  const graph = Array.isArray(data['@graph']) ? data['@graph'] : null;
  if (!graph) fail('index.html: JSON-LD has no @graph to localize');
  const page = graph.find((node) => node && node['@type'] === 'ProfilePage');
  if (!page) fail('index.html: JSON-LD @graph has no ProfilePage node');

  page['@id'] = ES_PROFILE_ID;
  page['url'] = ES_URL;
  page['inLanguage'] = 'es';
  if (esTitle) page['name'] = esTitle;

  const serialized = JSON.stringify(data, null, 2);
  return `${html.slice(0, match.index)}${match[1]}\n${serialized}\n${match[3]}${html.slice(match.index + match[0].length)}`;
}

// ---------------------------------------------------------------------------
// Sitemap
// ---------------------------------------------------------------------------

function buildSitemap() {
  const pairs = [
    { en: EN_URL, es: ES_URL },
    {
      en: `${EN_URL}projects/datagentra/`,
      es: `${ES_URL}projects/datagentra/`,
    },
  ];
  const entries = pairs.flatMap(({ en, es: esUrl }) => {
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>`,
      `    <xhtml:link rel="alternate" hreflang="es" href="${esUrl}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>`,
    ].join('\n');
    return [
      '  <url>',
      `    <loc>${en}</loc>`,
      '    <changefreq>monthly</changefreq>',
      alternates,
      '  </url>',
      '  <url>',
      `    <loc>${esUrl}</loc>`,
      '    <changefreq>monthly</changefreq>',
      alternates,
      '  </url>',
    ];
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
}

// ---------------------------------------------------------------------------
// Verify every relative asset referenced by the generated page exists.
// ---------------------------------------------------------------------------

function checkAssets(html) {
  const urls = new Set();
  const tagPattern = /<[a-zA-Z][^>]*>/g;
  let tagMatch;
  while ((tagMatch = tagPattern.exec(html)) !== null) {
    const tag = tagMatch[0];
    for (const attr of URL_ATTRS) {
      const value = getAttr(tag, attr);
      if (value !== null && !isRelativeUrl(value)) continue;
      if (value !== null) urls.add(value);
    }
    for (const attr of URL_LIST_ATTRS) {
      const value = getAttr(tag, attr);
      if (value === null) continue;
      for (const candidate of value.split(',')) {
        const url = candidate.trim().split(/\s+/)[0];
        if (url && isRelativeUrl(url)) urls.add(url);
      }
    }
  }
  const report = [];
  for (const url of [...urls].sort()) {
    if (!url.startsWith('../')) continue;
    const target = resolve(OUT_DIR, url);
    const ok = existsSync(target) && statSync(target).isFile();
    report.push({ url, ok });
  }
  return report;
}

// ---------------------------------------------------------------------------
// Build
// ---------------------------------------------------------------------------

const warnings = [];

let out = sourceHtml;
out = out.replace(/<html\b[^>]*>/i, (tag) => setAttr(tag, 'lang', 'es'));
out = stripHreflangLinks(out);
out = setCanonical(out);
out = setMeta(out, 'property', 'og:url', ES_URL);
out = setMeta(out, 'property', 'og:locale', 'es_AR');
out = setMeta(out, 'property', 'og:locale:alternate', 'en_US');
out = applyHeadTranslations(out, warnings);
out = insertHreflang(out);
out = localizeJsonLd(out, es['meta.title']);

const { html: rendered, textNodes, attrBindings, nested } = translateDocument(out);

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_HTML, rendered, 'utf8');
writeFileSync(OUT_SITEMAP, buildSitemap(), 'utf8');

const assetReport = checkAssets(rendered);
const missingAssets = assetReport.filter((entry) => !entry.ok);

console.log(`Generated ${OUT_HTML}`);
console.log(`Translated nodes: ${textNodes} text/HTML + ${attrBindings} attribute bindings (${textNodes + attrBindings} total)`);
console.log(`ES keys available: ${Object.keys(es).length}; keys used in index.html: ${usedKeys.size}; missing: 0`);
console.log(`Sitemap: ${OUT_SITEMAP} (en + es, hreflang alternates)`);

console.log(`Relative assets checked: ${assetReport.length}, missing: ${missingAssets.length}`);
for (const entry of assetReport) console.log(`  ${entry.ok ? 'ok     ' : 'MISSING'} ${entry.url}`);

if (nested.length > 0) {
  console.log(`WARNING: these translated elements contain nested i18n bindings that innerHTML replacement drops: ${nested.join(', ')}`);
}
if (warnings.length > 0) {
  console.log(`WARNING: no meta.* key in the ES dictionary; these head strings stayed English: ${warnings.join(', ')}`);
}
if (missingAssets.length > 0) {
  console.error(`ERROR: ${missingAssets.length} relative asset(s) do not resolve from es/`);
  process.exit(1);
}
