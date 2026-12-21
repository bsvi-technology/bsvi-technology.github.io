# Release and rollback

The site is static files built from source. Publishing is automatic: a push to
`main` builds the site, tests it, and deploys it to GitHub Pages. There is no
manual upload step and no separate host account.

## What is in the repository

- `pages/` and `src/` — the source of every page, in Arabic and English.
- `gen/build.mjs` — writes the deployable site to `site/`. Run `node gen/build.mjs`
  from the repository root. No dependencies beyond Node 18.
- `gen/smoke.mjs` — link, metadata, indexability and accessibility smoke test over
  the built output. Run `node gen/smoke.mjs` after every build; it exits non-zero on
  a failure. On the current build: 27 pages, 1132 checks, 0 failures.
- `gen/product.mjs` — the shell for the two product sections (`/products/pvm/`, `/products/lina/` and their English twins), which carry their own header, footer and navigation.
- `gen/shell.mjs` — holds the published address (`SITE_ORIGIN` and `BASE_PATH`).
  Canonicals, `og:url`, `og:image`, the sitemap, robots and the 404 links all come
  from it; change the address there and nowhere else.
- `.github/workflows/pages.yml` — the deploy. Build, smoke test, then upload `site/`
  as the Pages artifact. A failing smoke test stops the deploy, so a broken build
  never replaces a working site.
- `site/` — the built output. It is not committed; it is rebuilt on every push and
  can be produced locally with `node gen/build.mjs`.

## Release checklist

1. `node gen/build.mjs`
2. `node gen/smoke.mjs` — must report 0 failures.
3. Read the diff of the source: only the pages you meant to change should differ.
4. Confirm the language switcher on one Arabic and one English page opens the
   other language's copy of the same page.
5. Push to `main`. The workflow builds, tests and deploys; watch the run finish
   green before calling it published.
6. Open the published home page and one product page, in both languages, on a
   phone-sized viewport; confirm the layout, the theme toggle and the forms.
7. Record what was published: date, the commit, and the pages that changed.

## Rollback

What is live is always the last commit on `main` that deployed successfully.

1. Open the Actions tab and find the last deploy that was known good.
2. `git revert <commit>` for the change you want to undo, and push. The workflow
   builds and deploys the reverted tree.
3. Say plainly what the live site is serving afterwards: which commit, and which
   pages went back.

If a page is broken and the cause is not obvious, revert the whole change rather
than patching single files: a half-reverted site is harder to reason about than an
older one. Re-running an older successful workflow run from the Actions tab also
redeploys that exact artifact.

## What this repository does not do

- No analytics, no tracking scripts, no third-party embeds. If analytics is added
  later, it needs a consent decision first (see `ANALYTICS.md`).
- No server: the contact and demo-request forms post to the form endpoint named
  in `assets/contact.js`. Changing that endpoint is a release, not a tweak.
- No custom domain. The site is served on the `github.io` address above; keeping a
  different address would need a domain pointed at Pages.
