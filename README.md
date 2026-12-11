# MADPOP website

A Next.js App Router product showcase converted from the MADPOP HTML preview. The homepage and `/menu` are prerendered. The site preserves the original artwork, CSS cascade, cutout masks, responsive layouts, and animation timings.

## Run locally

Requires Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The catalogue supports direct links such as `/menu#sweet-corn`, `/menu#soft-serve`, and `/menu#desserts`. Old `/#details` links redirect to the catalogue.

## Build and host on a Node.js server

```sh
npm ci
npm run build
npm run start -- --hostname 0.0.0.0 --port 3000
```

Run the start command under your server's process manager, with HTTPS provided by your hosting platform or reverse proxy. Keep the build output, `public/`, and installed production dependencies together. Next.js serves the optimized images and self-hosted fonts; no database, API keys, or runtime Google Fonts requests are needed.

## Edit content

- `src/data/products.json`: product names, descriptions, artwork, and WhatsApp enquiry links.
- `src/data/reviews.json`: the original reviews.
- `src/data/soft-serve.json`: flavour images and descriptions.
- `src/components/sections/`: server-rendered homepage sections and shared site content.
- `src/components/menu/`: reusable product cards and interactive category/flavour controls.
- `src/lib/site-motion.ts`: scroll reveals, counters, smooth scrolling, signature transitions, and pointer effects. Animation listeners, observers, timers, and frames are cleaned up on navigation.
- `src/app/globals.css`: original styles and responsive refinements, in their original cascade order.
- `public/images/`: 45 distinct WebP images, 40 PNG cutout masks, and the favicon, extracted losslessly from the supplied HTML. `src/data/image-assets.json` records their dimensions; add an entry there when introducing new artwork.
- `public/fonts/`: self-hosted WOFF2 versions of the original four font families, with their OFL licenses.

Enquiry, social, and directions buttons link to the original WhatsApp, Instagram, and Google Maps destinations.

## SEO setup after hosting

The site includes crawl rules, page-specific sharing text, and business/menu structured data. Structured-data links currently use paths relative to the site's origin.

Once the final public domain is confirmed:

- Set `metadataBase`, per-page canonical URLs, and Open Graph page URLs.
- Add social preview images with absolute public URLs.
- Convert structured-data URLs and identifiers to the final absolute URLs.
- Generate `sitemap.xml` for `/` and `/menu`, and reference it in `robots.txt`.

No placeholder domain is published in the meantime.

## Verify

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

The browser tests run against a production server on port 3100 and cover desktop/mobile navigation, all product categories, image masks, enquiry links, flavour switching, keyboard tabs, FAQs, signature scrolling, and review navigation. To use an installed Google Chrome instead of Playwright's bundled Chromium, run `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e`.

To compare the running site with the original HTML at desktop, tablet, and phone sizes:

```sh
npm run compare:reference -- /absolute/path/to/MADPOP_Chrome_Preview.html http://localhost:3000
```

This checks the homepage and all four menu categories at eight widths (320, 390, 478, 786, 820, 821, 1024, and 1440px). It compares section geometry plus individual images, headings, cards, captions, navigation, and footer alignment, and writes a pixel/geometry report to `test-results/visual-comparison/`. Element bounds must match within 0.25px; mismatches fail the command. Set `MADPOP_SAVE_SCREENSHOTS=1` to also save the full-page comparison images. Animation clocks are frozen at matching positions for visual comparisons; the browser tests separately exercise motion and verify the hero remains clear of its caption after resizing from desktop to mobile. The comparison requires access to the original preview's Google Fonts stylesheet. `PLAYWRIGHT_CHANNEL` can select a browser channel; comparison defaults to an installed Google Chrome.
