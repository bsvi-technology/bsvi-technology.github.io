# BSVI Technology — site source

Source for https://bsvi-technology.github.io/ , the bilingual company site (Arabic at the root, English under `/en/`).
This is the authored source and the build recipe. It contains no credentials, no tokens and no vault material.

## Publishing

GitHub Pages serves this repository at `https://bsvi-technology.github.io/`,
at the organisation root. `gen/shell.mjs` holds that address in
one place, `SITE_ORIGIN` plus `BASE_PATH`; every absolute URL the build writes
(canonical, hreflang, `og:image`, sitemap, robots, the 404 links) comes from it, so
moving the site again is a change there and nowhere else.

Publishing is automatic. A push to `main` runs `.github/workflows/pages.yml`, which
builds the site, runs the smoke test, and deploys `site/` to Pages only if the test
passes. Nothing is deployed by hand, and the source directories are never served.

## Build

Requirements: Node 18 or newer. No npm packages are needed for the build itself.

```bash
node gen/build.mjs
```

That reads `src/`, `pages/` and `assets/`, and writes a complete, deployable site into `site/`.
That folder is what gets published; nothing is server-rendered.

### How source becomes output

- `pages/ar/*.mjs` and `pages/en/*.mjs` each export one function that returns the full HTML for one page. Page bodies live here as template strings; nothing is fetched at build time. The four product pages (`ar/pvm.mjs`, `ar/lina.mjs`, `en/pvm.mjs`, `en/lina.mjs`) build through `gen/product.mjs`, not the company shell: they are their own sections, at `/products/pvm/`, `/products/lina/`, `/en/products/pvm/` and `/en/products/lina/`. The bare `/pvm/` and `/lina/` paths belong to the two applications.
- `gen/shell.mjs` holds the page shell: `<head>`, metadata, the header, the footer, the theme bootstrap script, the language switch, the theme toggle, and the `frame()` helper used for the screenshot figures. `page()` wraps a body with the shell; `dualLogo()` renders the light/ink logo pair.
- `src/style.1.css`, `src/style.2.css` and `src/style.3.css` are concatenated into `site/assets/style.css` in that order. Part 1 is tokens (light and dark palettes), the type scale, layout, header, buttons and hero. Part 2 is the rest of the company components and the responsive rules. Part 3 is the product sections: their accents, headers, footers and type treatments, scoped to `body.prod`.
- `src/app.js` becomes `site/assets/app.js`: mobile menu, reveal-on-scroll, copy buttons, the light/dark toggle and its persistence.
- `assets/contact.js` is copied unchanged to `site/assets/contact.js`. It is the form handler that posts to the contact table; the contact and request pages load it.
- `assets/fonts`, `assets/img`, `assets/files` and `assets/brand` are copied as they are.
- `gen/build.mjs` also writes `404.html`, `robots.txt` and `sitemap.xml`, and the four redirect stubs at the product pages' old addresses (`/pvm.html`, `/lina.html`, `/en/pvm.html`, `/en/lina.html`). A stub answers with `noindex`, a canonical to the new section and an instant redirect, so a link that was already shared still lands on the right product.

Two optional generators are included for completeness:

- `gen/logos.py` redraws the BSVI, PVM and Lina logo SVGs into `assets/brand/` from the shipped font files. Needs Python 3 with fontTools and brotli. Not part of the normal build; the SVGs are already committed.
- `gen/og.html` and `gen/icon.html` are the HTML cards that were rendered to `assets/img/og-cover.png` (1200x630 social preview) and `assets/img/apple-touch-icon.png` (180x180). Render them with any headless browser at those exact viewport sizes. Their `<img src>` and `@font-face` paths point at the deployed site's asset paths, so adjust them if you re-render.

## Layout

```
pages/ar/            eleven Arabic pages: index, pvm, lina, about, contact, request,
                     privacy, industries, security, resources, glossary
pages/en/            the same eleven in English
gen/shell.mjs        the company shell: head, header, footer, helpers
gen/product.mjs      the product sections' shell: their own header, footer, nav
gen/build.mjs        the build
gen/logos.py         logo generator (optional)
src/style.1.css      tokens, type, layout, header, buttons, hero
src/style.2.css      components, forms, footer, responsive
src/style.3.css      the two product sections: accents, headers, footers
src/app.js           interface behaviour, including the theme toggle
assets/brand/        BSVI, PVM and Lina lockups and marks, each in a light-text and an ink version
assets/fonts/        IBM Plex Sans Arabic and IBM Plex Mono, self-hosted woff2
assets/img/          product screenshots, social preview, touch icon
assets/files/        the Lina Excel/WPS list offered for download
assets/contact.js    contact and demo-request form handler
```

## Notes for whoever compares output to the live site

- `gen/build.mjs` writes `sitemap.xml` with today's date in `<lastmod>`, so that line will differ from the live file; everything else should match byte for byte.
- The theme is set on `<html data-theme>` by a small inline script in the head, before the stylesheet, so the first paint is already in the right mode. Default is the system preference; a click stores the choice in `localStorage` under `bsvi-theme`.
- The contact and demo-request forms post to the same table the live site uses. `assets/contact.js` contains the project's publishable (public) key, which is already shipped in the page for every visitor. It is not a secret and grants insert only.
- Logos: `*-logo.svg` is for dark backgrounds, `*-logo-ink.svg` for light. The header, footer and product lockups render both and let CSS pick per theme.
