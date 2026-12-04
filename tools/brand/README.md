# Images de marque du site

`brand.mjs` génère les images de marque servies par le site à partir de sources versionnées.
Le moteur de rendu `@resvg/resvg-js` est épinglé en version exacte (2.6.2, `package.json`,
`package-lock.json`).

    cd tools/brand
    npm ci
    npm run brand

## Entrées (`brand/`)

- `monogram.svg` : source unique du monogramme T.Dev (viewBox 64×64, fond arrondi). La variante à
  fond carré plein est dérivée par le générateur.
- `fonts/Inter-Regular.ttf`, `fonts/Inter-SemiBold.ttf` : Inter 4.1 (release officielle
  `rsms/inter` v4.1, `extras/ttf/`), licence SIL OFL 1.1 dans `fonts/OFL.txt`. Rendu avec
  `loadSystemFonts: false` et ces seuls fichiers ; le script échoue si un texte se rend sans
  police chargée ou avec une police système.
- `recibo/feature-graphic-{en,fr}.png` : images de présentation Play Store copiées du dépôt Recibo
  (`store-listing/feature-graphic/`, 1024×500) :
  - `feature-graphic-en.png` : `5619acd32fc958ee600be8bf9c105e2a0205b47315fb9c5639be0aa1ac7d4542`
  - `feature-graphic-fr.png` : `aa2da710db92579f22ec2abbe82d1fcfd21f1a33a45fbe286669621c8df50571`

## Sorties (`public/`)

| Fichier | Taille | Contenu |
|---|---|---|
| `favicon.svg` | vectoriel | monogramme, fond arrondi (octets de `monogram.svg`) |
| `favicon-32.png` | 32×32 | monogramme, fond arrondi (RGBA) |
| `apple-touch-icon.png` | 180×180 | monogramme, fond carré plein (RGB, sans transparence) |
| `og-default.png` | 1200×630 | fond #2F4253, monogramme (tuile #46596B), « T.Dev », « Android apps · tdevapps.com » |
| `og-recibo-{en,fr}.png` | 1200×630 | image de présentation Recibo à l'échelle 1:1, centrée en largeur, calée en bas |

Règle : aucun octet de ces sorties ne change sans changement d'une entrée ou du générateur.
