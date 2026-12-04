// Contrôle des liens et ressources de dist/ (plan 6e, décision 19). Hors du build :
// `npm run build`, puis `npm run check:links`. Code de sortie 1 au moindre échec.
//
// Règles, sur chaque page HTML de dist/ (le résultat complet, jamais un extrait) :
// - aucune ressource chargée : ni <script>, ni attribut src/srcset, ni @import ou url( ; <link>
//   limité à canonical/alternate, plus icon et apple-touch-icon vers un chemin local (/…, ni //
//   ni schéma) d'un fichier présent dans dist/ (2b-4-2) ;
// - Open Graph (2b-4-2) : og:title, og:description, og:url, og:type, og:image, og:site_name et
//   twitter:card présents et non vides ; og:url = href du link canonical ; og:image commence par
//   https://tdevapps.com/ et pointe vers un fichier présent dans dist/ ;
// - lien relatif (/…) ou absolu https://tdevapps.com/… : doit pointer vers un fichier généré ;
// - page juridique (apps/<slug>/privacy|delete-account, en et fr) : ses liens externes (http(s)
//   et mailto) sont exactement ceux du Markdown source src/content/legal/<slug>/<kind>/<langue>.md,
//   ni plus ni moins, ordre indifférent ;
// - autre page : liens externes limités à la liste fermée ALLOWED_OTHER_PAGES et aux mailto:.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://tdevapps.com';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(process.argv[2] ?? path.join(root, 'dist'));
const legalDir = path.join(root, 'src', 'content', 'legal');

/** Liens externes admis sur les pages non juridiques (les mailto: y sont admis). */
const ALLOWED_OTHER_PAGES = ['https://play.google.com/store/apps/details?id=com.talbidev.recibo'];

const LEGAL_PAGE = /^(?:(fr)\/)?apps\/([a-z0-9-]+)\/(privacy|delete-account)\/index\.html$/;

/** Liens externes d'un Markdown juridique : [texte](url), <url> et url nue. */
function sourceLinks(file) {
  const md = fs.readFileSync(file, 'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
  const links = new Set();
  for (const m of md.matchAll(/\]\(((?:https?:\/\/|mailto:)[^)\s]+)\)/g)) links.add(m[1]);
  for (const m of md.matchAll(/<((?:https?:\/\/|mailto:)[^>\s]+)>/g)) links.add(m[1]);
  for (const m of md.matchAll(/(?<![(<])\bhttps?:\/\/[^\s)<>\]]+/g)) links.add(m[0].replace(/[.,;:]+$/, ''));
  for (const l of links) if (l.startsWith(`${SITE}/`)) links.delete(l);
  return links;
}

if (!fs.existsSync(dist)) {
  console.error(`dist/ absent (${dist}) : lancer npm run build d'abord.`);
  process.exit(1);
}

const files = [];
const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else files.push(p);
  });
walk(dist);
const pages = files.filter((f) => f.endsWith('.html'));

const generated = (urlPath) => {
  const clean = decodeURI(urlPath.split('#')[0].split('?')[0]);
  return fs.existsSync(path.join(dist, clean.endsWith('/') ? `${clean}index.html` : clean));
};

/** Balises Open Graph obligatoires sur chaque page (2b-4-2). */
const OG_REQUIRED = ['og:title', 'og:description', 'og:url', 'og:type', 'og:image', 'og:site_name', 'twitter:card'];

const decode = (v) =>
  v.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
/** Valeur décodée d'un attribut (guillemets doubles) d'une balise ; undefined s'il est absent. */
const attr = (tag, name) => {
  const v = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1];
  return v === undefined ? undefined : decode(v);
};

const failures = [];
const counts = {};
const count = (k, n = 1) => (counts[k] = (counts[k] ?? 0) + n);

for (const file of pages) {
  const page = path.relative(dist, file).split(path.sep).join('/');
  const html = fs.readFileSync(file, 'utf8');
  if (/<script\b/i.test(html)) failures.push(`${page} : <script>`);
  if (/\s(src|srcset)=/i.test(html)) failures.push(`${page} : attribut src/srcset`);
  if (/@import|url\(/i.test(html)) failures.push(`${page} : @import ou url(`);
  let canonical;
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = m[0];
    const rel = attr(tag, 'rel');
    const href = attr(tag, 'href');
    if (rel === 'canonical') {
      if (canonical !== undefined) failures.push(`${page} : <link rel="canonical"> en double : ${tag}`);
      canonical = href;
    } else if (rel === 'alternate') {
      // Règle inchangée : hreflang contrôlé par la boucle des href ci-dessous.
    } else if (rel === 'icon' || rel === 'apple-touch-icon') {
      if (href === undefined || !/^\/(?!\/)/.test(href)) {
        failures.push(`${page} : <link rel="${rel}"> hors chemin local : ${href ?? '(sans href)'}`);
      } else if (!generated(href)) {
        failures.push(`${page} : <link rel="${rel}"> vers un fichier absent de dist/ : ${href}`);
      } else count(`link ${rel}`);
    } else failures.push(`${page} : <link> non admis : ${tag}`);
  }

  const meta = new Map();
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const key = attr(m[0], 'property') ?? attr(m[0], 'name');
    if (key === undefined) continue;
    if (meta.has(key)) failures.push(`${page} : <meta ${key}> en double`);
    meta.set(key, attr(m[0], 'content'));
  }
  for (const key of OG_REQUIRED) {
    if (!meta.get(key)) failures.push(`${page} : <meta ${key}> absente ou vide`);
  }
  const ogUrl = meta.get('og:url');
  if (ogUrl && ogUrl !== canonical) {
    failures.push(`${page} : <meta og:url> ${ogUrl} différente du canonical ${canonical ?? '(absent)'}`);
  }
  const ogImage = meta.get('og:image');
  if (ogImage) {
    if (!ogImage.startsWith(`${SITE}/`)) failures.push(`${page} : <meta og:image> hors ${SITE}/ : ${ogImage}`);
    else if (!generated(ogImage.slice(SITE.length))) {
      failures.push(`${page} : <meta og:image> vers un fichier absent de dist/ : ${ogImage}`);
    } else count('og:image');
  }

  const external = new Set();
  for (const m of html.matchAll(/\s(?:href|action)="([^"]*)"/gi)) {
    const url = m[1].replace(/&amp;/g, '&');
    if (url.startsWith('#')) count('ancre');
    else if (url.startsWith('/') || url.startsWith(`${SITE}/`)) {
      const p = url.startsWith('/') ? url : url.slice(SITE.length);
      if (generated(p)) count(url.startsWith('/') ? 'interne' : 'absolu tdevapps.com');
      else failures.push(`${page} : lien interne sans page générée ${url}`);
    } else external.add(url);
  }

  const legal = page.match(LEGAL_PAGE);
  if (legal) {
    const [, lang = 'en', slug, kind] = legal;
    const src = path.join(legalDir, slug, kind, `${lang}.md`);
    if (!fs.existsSync(src)) {
      failures.push(`${page} : source juridique absente ${path.relative(root, src)}`);
      continue;
    }
    const expected = sourceLinks(src);
    for (const u of external) {
      if (!expected.has(u)) failures.push(`${page} : lien externe absent de la source ${u}`);
    }
    for (const u of expected) {
      if (!external.has(u)) failures.push(`${page} : lien de la source absent du HTML ${u}`);
    }
    count('externe (page juridique, = source)', external.size);
  } else {
    for (const u of external) {
      if (u.startsWith('mailto:')) count('mailto (hors pages juridiques)');
      else if (ALLOWED_OTHER_PAGES.includes(u)) count('externe admis (liste fermée)');
      else failures.push(`${page} : lien externe non admis ${u}`);
    }
  }
}

console.log(`${pages.length} pages HTML, ${files.length} fichiers dans dist/`);
for (const [k, v] of Object.entries(counts)) console.log(`  ${k} : ${v}`);
if (failures.length) {
  console.error(`ÉCHEC : ${failures.length}`);
  failures.forEach((f) => console.error(`  ${f}`));
  process.exit(1);
}
console.log('OK : 0 échec');
