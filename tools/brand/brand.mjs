// Images de marque du site (2b-4-1) : favicon, icône Apple, images Open Graph.
//
// Entrées (brand/) : monogram.svg (source unique du monogramme T.Dev), fonts/Inter-*.ttf (OFL),
// recibo/feature-graphic-{en,fr}.png (copies du dépôt Recibo, SHA-256 dans README.md).
// Sorties (public/) : favicon.svg, favicon-32.png, apple-touch-icon.png, og-default.png,
// og-recibo-en.png, og-recibo-fr.png.
//
// Contrôles bloquants : chaque texte est mesuré avec Inter chargé (boîte non vide) ET sans aucune
// police (boîte vide : resvg ne retombe sur aucune police système), la graisse 600 rend autrement
// que la 400, le texte reste dans ses marges, contraste >= 4,5:1, PNG opaques sans transparence.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';

const require = createRequire(import.meta.url);
const { Resvg } = require('@resvg/resvg-js');

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const BRAND = join(REPO, 'brand');
const OUT = join(REPO, 'public');
const FONT_FILES = ['Inter-Regular.ttf', 'Inter-SemiBold.ttf'].map((f) => join(BRAND, 'fonts', f));
const FAMILY = 'Inter';

const BACKGROUND = '#46596B'; // tuile du monogramme, fond de og-recibo
const OG_DEFAULT_BG = '#2F4253'; // fond de og-default
const TITLE_COLOR = '#FFFFFF';
const TAGLINE_COLOR = '#DCE3EA';
const OG = { w: 1200, h: 630, margin: 64 };

const withFonts = { font: { fontFiles: FONT_FILES, loadSystemFonts: false, defaultFontFamily: FAMILY } };
const noFonts = { font: { fontFiles: [], loadSystemFonts: false, defaultFontFamily: FAMILY } };

// --- Monogramme ---------------------------------------------------------------------------------
const monogram = readFileSync(join(BRAND, 'monogram.svg'), 'utf8');
if (monogram.includes('\r')) throw new Error('brand/monogram.svg contient des CR (attendu : LF, voir .gitattributes)');
const ROUNDED_BG = '<rect width="64" height="64" rx="12" fill="#46596B"/>';
if (monogram.split(ROUNDED_BG).length !== 2) throw new Error('monogram.svg : fond arrondi introuvable ou en double');
const monogramSquare = monogram.replace(ROUNDED_BG, '<rect width="64" height="64" fill="#46596B"/>');
const monogramInner = (svg) => svg.replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\n?$/, '');

// --- PNG ----------------------------------------------------------------------------------------
const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
function encodePng(width, height, rgba, { alpha }) {
  const channels = alpha ? 4 : 3;
  const raw = Buffer.alloc((width * channels + 1) * height);
  for (let y = 0; y < height; y++) {
    const row = y * (width * channels + 1);
    raw[row] = 0;
    for (let x = 0; x < width; x++) {
      const s = (y * width + x) * 4;
      if (!alpha && rgba[s + 3] !== 255) throw new Error(`pixel transparent en ${x},${y} (alpha ${rgba[s + 3]})`);
      rgba.copy(raw, row + 1 + x * channels, s, s + channels);
    }
  }
  const chunk = (type, body) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(body.length);
    const tb = Buffer.concat([Buffer.from(type, 'ascii'), body]);
    const sum = Buffer.alloc(4);
    sum.writeUInt32BE(crc32(tb));
    return Buffer.concat([len, tb, sum]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = alpha ? 6 : 2;
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

// Lecture d'un PNG RGB 8 bits non entrelacé (format des images Recibo) : dimensions seulement.
function pngSize(buf) {
  if (buf.toString('ascii', 12, 16) !== 'IHDR') throw new Error('PNG sans IHDR');
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const written = [];
function render(name, svg, w, h, { alpha }) {
  const r = new Resvg(svg, { ...withFonts, fitTo: { mode: 'width', value: w } }).render();
  if (r.width !== w || r.height !== h) throw new Error(`${name} : rendu ${r.width}×${r.height}, attendu ${w}×${h}`);
  write(name, encodePng(w, h, r.pixels, { alpha }));
  return r.pixels;
}
function write(name, bytes) {
  writeFileSync(join(OUT, name), bytes);
  written.push([name, bytes]);
}

// --- Texte : contrôles de police ----------------------------------------------------------------
const escapeXml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const text = (t, { x, y, size, weight, fill }) =>
  `<text x="${x}" y="${y}" font-family="${FAMILY}" font-size="${size}" font-weight="${weight}" fill="${fill}">${escapeXml(t)}</text>`;
const bbox = (el, opts) => new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${OG.w}" height="${OG.h}">${el}</svg>`, opts).getBBox();
function measure(el) {
  const box = bbox(el, withFonts);
  if (!box) throw new Error(`Texte sans police chargée : ${el}`);
  if (bbox(el, noFonts)) throw new Error(`Texte rendu sans aucune police fournie (repli système ?) : ${el}`);
  return { left: box.x, top: box.y, right: box.x + box.width, bottom: box.y + box.height };
}

function luminance(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const contrast = (a, b) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
for (const c of [TITLE_COLOR, TAGLINE_COLOR]) {
  const ratio = contrast(c, OG_DEFAULT_BG);
  if (ratio < 4.5) throw new Error(`Contraste insuffisant : ${c} sur ${OG_DEFAULT_BG}`);
  console.log(`Contraste ${c} sur ${OG_DEFAULT_BG} : ${ratio.toFixed(2)}:1`);
}

// --- Sorties ------------------------------------------------------------------------------------
mkdirSync(OUT, { recursive: true });

write('favicon.svg', Buffer.from(monogram, 'utf8'));
render('favicon-32.png', monogram, 32, 32, { alpha: true });
render('apple-touch-icon.png', monogramSquare, 180, 180, { alpha: false });

// og-default : monogramme à gauche, « T.Dev » et l'accroche à droite, bloc centré verticalement.
const MONO = 256;
const monoX = 128;
const monoY = (OG.h - MONO) / 2;
const textX = monoX + MONO + 64;
const title = { size: 128, weight: 600, fill: TITLE_COLOR };
const tagline = { size: 40, weight: 400, fill: TAGLINE_COLOR };
const TITLE_TEXT = 'T.Dev';
const TAGLINE_TEXT = 'Android apps · tdevapps.com';
{
  const regular = measure(text(TITLE_TEXT, { ...title, weight: 400, x: 0, y: 200 }));
  const semibold = measure(text(TITLE_TEXT, { ...title, x: 0, y: 200 }));
  if (Math.abs((semibold.right - semibold.left) - (regular.right - regular.left)) < 1) {
    throw new Error('Graisse 600 rendue comme la 400 : Inter SemiBold non chargée');
  }
}
// Placement : titre et accroche séparés de TEXT_GAP, bloc centré sur le centre du monogramme.
const TEXT_GAP = 40;
const probeTitle = measure(text(TITLE_TEXT, { ...title, x: textX, y: 0 }));
const probeTag = measure(text(TAGLINE_TEXT, { ...tagline, x: textX, y: 0 }));
const titleH = probeTitle.bottom - probeTitle.top;
const blockH = titleH + TEXT_GAP + (probeTag.bottom - probeTag.top);
const blockTop = monoY + MONO / 2 - blockH / 2;
const titleY = Math.round(blockTop - probeTitle.top);
const tagY = Math.round(blockTop + titleH + TEXT_GAP - probeTag.top);
const titleEl = text(TITLE_TEXT, { ...title, x: textX, y: titleY });
const tagEl = text(TAGLINE_TEXT, { ...tagline, x: textX, y: tagY });
for (const [n, el] of [['titre', titleEl], ['accroche', tagEl]]) {
  const b = measure(el);
  if (b.left < OG.margin || b.right > OG.w - OG.margin || b.top < OG.margin || b.bottom > OG.h - OG.margin) {
    throw new Error(`og-default : ${n} hors marges (${JSON.stringify(b)})`);
  }
  console.log(`og-default : ${n} x ${b.left.toFixed(0)}–${b.right.toFixed(0)}, y ${b.top.toFixed(0)}–${b.bottom.toFixed(0)}`);
}
const ogDefault = `<svg xmlns="http://www.w3.org/2000/svg" width="${OG.w}" height="${OG.h}" viewBox="0 0 ${OG.w} ${OG.h}">
  <rect width="${OG.w}" height="${OG.h}" fill="${OG_DEFAULT_BG}"/>
  <svg x="${monoX}" y="${monoY}" width="${MONO}" height="${MONO}" viewBox="0 0 64 64">${monogramInner(monogram)}</svg>
  ${titleEl}
  ${tagEl}
</svg>`;
render('og-default.png', ogDefault, OG.w, OG.h, { alpha: false });

// og-recibo-{en,fr} : image de présentation à sa taille d'origine (1:1, sans mise à l'échelle), centrée
// horizontalement et calée en bas (le téléphone déborde par le bas de l'image d'origine).
for (const lang of ['en', 'fr']) {
  const src = readFileSync(join(BRAND, 'recibo', `feature-graphic-${lang}.png`));
  const { width, height } = pngSize(src);
  if (width > OG.w || height > OG.h) throw new Error(`feature-graphic-${lang} : ${width}×${height} plus grande que ${OG.w}×${OG.h}`);
  const x = (OG.w - width) / 2;
  const y = OG.h - height;
  if (!Number.isInteger(x) || !Number.isInteger(y)) throw new Error(`feature-graphic-${lang} : décalage non entier (${x}, ${y})`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${OG.w}" height="${OG.h}" viewBox="0 0 ${OG.w} ${OG.h}">
  <rect width="${OG.w}" height="${OG.h}" fill="${BACKGROUND}"/>
  <image x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="none" xlink:href="data:image/png;base64,${src.toString('base64')}"/>
</svg>`;
  const pixels = render(`og-recibo-${lang}.png`, svg, OG.w, OG.h, { alpha: false });
  // Copie 1:1 : la zone centrale doit reproduire exactement les pixels de l'image d'origine.
  const alone = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}"><image width="${width}" height="${height}" xlink:href="data:image/png;base64,${src.toString('base64')}"/></svg>`).render().pixels;
  for (let row = 0; row < height; row++) {
    const a = alone.subarray(row * width * 4, (row + 1) * width * 4);
    const b = pixels.subarray(((y + row) * OG.w + x) * 4, ((y + row) * OG.w + x + width) * 4);
    if (!a.equals(b)) throw new Error(`og-recibo-${lang} : ligne ${row} différente de l'image d'origine`);
  }
  console.log(`og-recibo-${lang} : ${width}×${height} posée en ${x},${y}, pixels identiques à l'origine`);
}

for (const [name, bytes] of written) {
  console.log(`public/${name}  ${bytes.length} o  ${createHash('sha256').update(bytes).digest('hex')}`);
}
