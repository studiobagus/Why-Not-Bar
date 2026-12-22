# Why Not Bar — Legian, Bali

Responsive static website for Why Not Bar in Legian, Bali. Published with GitHub Pages from `main`.

## Repository structure

- `index.html` — page content, SEO metadata, navigation, and gallery markup.
- `styles.css` — responsive visual system and gallery layout.
- `script.js` — navigation and interactive behavior.
- `site-config.js` — editable contact configuration.
- `assets/images/` — original venue and guest photography.
- `.github/workflows/deploy.yml` — GitHub Pages deployment.
- `.github/workflows/site-check.yml` — structure and gallery asset checks.

## Gallery image filenames

The gallery expects these seven original WEBP files in `assets/images/`:

1. `IMG-20261222-WA0000.webp`
2. `IMG-20261222-WA0001.webp`
3. `IMG-20261222-WA0002.webp`
4. `IMG-20261222-WA0003.webp`
5. `IMG-20261222-WA0004.webp`
6. `IMG-20261222-WA0005.webp`
7. `IMG-20261222-WA0006.webp`

Keep the filenames unchanged so the gallery markup resolves correctly. The check workflow reports missing images; Pages deployment remains independent.

## Configure contact details

Edit `site-config.js` and set the WhatsApp number in international digits-only format and the official Instagram URL. Do not publish placeholder contact details.

## SEO

Primary target: Legian Beach Bar. Supporting phrases include Beach Bar Legian Bali, beachfront bar Legian, bean bag beach bar Bali, and sunset drinks Legian. Keep the canonical URL aligned with the production domain.
