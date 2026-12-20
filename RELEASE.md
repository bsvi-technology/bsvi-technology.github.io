# Release and rollback

The site is static files built from source. Nothing is deployed from this
repository automatically: publishing is a deliberate step, taken by the owner.

## What is in the repository

- `pages/` and `src/` — the source of every page, in Arabic and English.
- `gen/build.mjs` — writes the deployable site to `site/`. Run `node gen/build.mjs`
  from the repository root. No dependencies beyond Node 18.
- `gen/smoke.mjs` — link, metadata and accessibility smoke test over the built
  output. Run `node gen/smoke.mjs` after every build; it exits non-zero on a
  failure. On the current build: 13 pages, 461 checks, 0 failures.
- `site/` — the built output. It is committed so the deployed files and the
  source can be compared, and so a rollback has something to roll back to.

## Release checklist

1. `node gen/build.mjs`
2. `node gen/smoke.mjs` — must report 0 failures.
3. Read the diff of `site/`: only the pages you meant to change should differ.
4. Confirm the language switcher on one Arabic and one English page opens the
   other language's copy of the same page.
5. Publish (owner's step): `npx surge ./site bsvi-technology.surge.sh`
6. Open the published home page and one product page, in both languages, on a
   phone-sized viewport; confirm the layout, the theme toggle and the forms.
7. Record what was published: date, the commit, and the pages that changed.

## Rollback

The previous published files are always the previous commit of `site/`.

1. `git log --oneline -- site/` and pick the last commit that was live.
2. `git checkout <commit> -- site/`
3. `npx surge ./site bsvi-technology.surge.sh` (owner's step).
4. Say plainly what the live site is serving afterwards: which commit, and which
   pages went back.

If a page is broken and the cause is not obvious, restore the whole `site/`
directory from that commit rather than patching single files: a half-restored
site is harder to reason about than an older one.

## What this repository does not do

- No analytics, no tracking scripts, no third-party embeds. If analytics is added
  later, it needs a consent decision first (see `ANALYTICS.md`).
- No server: the contact and demo-request forms post to the form endpoint named
  in `assets/contact.js`. Changing that endpoint is a release, not a tweak.
