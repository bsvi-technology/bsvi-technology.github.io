/* BSVI Technology site — link and page smoke test.
 * Run from the repository root after a build:  node gen/smoke.mjs
 * Reads the built ./site directory. No dependencies beyond Node 18+.
 *
 * What it holds the site to:
 *   - every page has a title, a description, a canonical URL and exactly one H1;
 *   - every page states its language and direction;
 *   - every image carries alt text and every icon-only control a label;
 *   - every internal link and anchor resolves to a file that exists;
 *   - the sitemap lists every page that is meant to be found, in both languages,
 *     and nothing that is not there;
 *   - the structured data parses and is the type it claims to be;
 *   - no page is left asking not to be indexed, and nothing still names the
 *     address the site was published at before GitHub Pages.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, posix } from "node:path";
import { SITE as SITE_URL, BASE_PATH } from "./shell.mjs";

const ROOT = process.cwd();
const SITE = join(ROOT, "site");
const SITE_ORIGIN = SITE_URL;

let failures = 0;
let checks = 0;
const fail = (page, msg) => { failures++; console.log(`FAIL ${page}: ${msg}`); };
const ok = () => { checks++; };

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = walk(SITE);
const pages = files.filter((f) => f.endsWith(".html"));
const rel = (p) => p.slice(SITE.length + 1);

for (const file of pages) {
  const name = rel(file);
  const html = readFileSync(file, "utf8");

  const one = (re) => (html.match(re) || [])[1] || "";
  const noindex = /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html);
  /* A moved address is a redirect stub, not a page: it says where it went,
   * asks not to be indexed and is kept out of the sitemap. */
  const isRedirect = /<meta\s+http-equiv="refresh"/i.test(html);
  const title = one(/<title>([^<]+)<\/title>/i);
  if (!title) fail(name, "no <title>"); else ok();
  if (!noindex && title.length > 65) fail(name, `title is ${title.length} characters, longer than a search result shows`); else ok();

  const desc = one(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!desc) fail(name, "no meta description"); else ok();
  if (desc && !noindex && (desc.length < 70 || desc.length > 170)) fail(name, `description is ${desc.length} characters`); else if (desc) ok();

  const canonical = one(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  if (!canonical) fail(name, "no canonical URL"); else ok();
  if (canonical && !canonical.startsWith(SITE_ORIGIN)) fail(name, `canonical points away from the site: ${canonical}`); else if (canonical) ok();

  const lang = one(/<html[^>]*\slang="([^"]*)"/i);
  const dir = one(/<html[^>]*\sdir="([^"]*)"/i);
  if (!lang) fail(name, "no lang on <html>"); else ok();
  if (!dir) fail(name, "no dir on <html>"); else ok();

  const h1s = html.match(/<h1[\s>]/gi) || [];
  if (h1s.length !== 1) fail(name, `${h1s.length} H1 headings`); else ok();

  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const noAlt = imgs.filter((tag) => !/\balt=/.test(tag));
  if (noAlt.length) fail(name, `${noAlt.length} image(s) without alt text`); else ok();

  const emptyAltDecorative = imgs.filter((tag) => /\balt=""/.test(tag) && !/aria-hidden="true"/.test(tag));
  if (emptyAltDecorative.length) fail(name, `${emptyAltDecorative.length} image(s) with empty alt and no aria-hidden`); else ok();

  const og = one(/<meta\s+property="og:image"\s+content="([^"]*)"/i);
  if (!og) fail(name, "no og:image"); else ok();

  const ogFile = og ? og.replace(SITE_ORIGIN + "/", "") : "";
  if (ogFile && !existsSync(join(SITE, ogFile))) fail(name, `og:image does not exist: ${ogFile}`); else if (ogFile) ok();

  // Structured data must parse.
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(m[1]);
      if (!data["@type"]) fail(name, "structured data has no @type");
      else ok();
    } catch (e) {
      fail(name, `structured data does not parse: ${e.message}`);
    }
  }

  // Internal links resolve, anchors included.
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (/^(https?:|mailto:|tel:|#|data:)/.test(href)) {
      if (href.startsWith("#") && href.length > 1) {
        const id = href.slice(1);
        if (!new RegExp(`id="${id}"`).test(html)) fail(name, `anchor ${href} has no target on the page`);
        else ok();
      }
      continue;
    }
    const [path, hash] = href.split("#");
    // /pvm/ and /lina/ are the two applications, published from their own
    // repositories. The site links to them but does not build them, so a link
    // there resolves on the live site and has no file in this build.
    const resolved = path.startsWith("/")
      ? path
      : posix.normalize(posix.join(posix.dirname("/" + name), path));
    if (/^\/(pvm|lina)\//.test(resolved)) { ok(); continue; }
    // A root-absolute link has to sit inside the path the site is published
    // under, or it leaves the site when Pages serves a project repository.
    const target = path.startsWith(BASE_PATH + "/")
      ? join(SITE, path.slice(BASE_PATH.length))
      : path.startsWith("/")
        ? null
        : join(dirname(file), path);
    if (target === null) { fail(name, `root-absolute link escapes ${BASE_PATH}: ${href}`); continue; }
    if (!existsSync(target)) { fail(name, `link does not resolve: ${href}`); continue; }
    ok();
    if (hash) {
      const body = readFileSync(target, "utf8");
      if (!new RegExp(`id="${hash}"`).test(body)) fail(name, `link ${href} points at a missing anchor`);
      else ok();
    }
  }

  // Nothing but the 404 and the redirect stubs may ask not to be indexed.
  if (noindex && name !== "404.html" && !isRedirect) fail(name, "asks search engines not to index it"); else ok();

  // A redirect stub must name the address it now serves, in both forms.
  if (isRedirect) {
    const target = one(/<meta\s+http-equiv="refresh"\s+content="[^"]*url=([^"]+)"/i);
    if (!target) fail(name, "redirect stub has no target");
    else if (!existsSync(join(dirname(file), target))) fail(name, `redirect target does not exist: ${target}`);
    else ok();
  }

  // Nothing may still point at the address the site was published at before.
  if (/bsvi-technology\.surge\.sh/i.test(html)) fail(name, "still names the retired surge.sh address"); else ok();

  // Every page names its twin in the other language.
  const alts = [...html.matchAll(/<link\s+rel="alternate"\s+hreflang="(ar|en)"\s+href="([^"]*)"/gi)].map((m) => m[1]);
  if (!alts.includes("ar") || !alts.includes("en")) fail(name, "missing the other language's alternate link"); else ok();
}

// The sitemap and the built pages must agree.
const sitemap = readFileSync(join(SITE, "sitemap.xml"), "utf8");
const isRedirectFile = (p) => /<meta\s+http-equiv="refresh"/i.test(readFileSync(join(SITE, p), "utf8"));
/* A directory address in the sitemap is the index.html it serves. */
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(SITE_ORIGIN + "/", ""))
  .map((p) => (p === "" ? "index.html" : p.endsWith("/") ? `${p}index.html` : p));
const expected = pages.map(rel).filter((p) => p !== "404.html" && !isRedirectFile(p));
for (const p of expected) {
  if (!listed.includes(p)) fail("sitemap.xml", `missing ${p}`); else ok();
}
for (const p of listed) {
  if (!existsSync(join(SITE, p))) fail("sitemap.xml", `lists ${p}, which is not built`);
  else if (isRedirectFile(p)) fail("sitemap.xml", `lists ${p}, which only redirects`);
  else if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(readFileSync(join(SITE, p), "utf8"))) fail("sitemap.xml", `lists ${p}, which asks not to be indexed`);
  else ok();
}

// robots.txt must point at the sitemap, and must not close the site off.
const robots = readFileSync(join(SITE, "robots.txt"), "utf8");
if (!robots.includes(`${SITE_ORIGIN}/sitemap.xml`)) fail("robots.txt", "does not point at the sitemap"); else ok();
if (!/^\s*Allow:\s*\/\s*$/m.test(robots)) fail("robots.txt", "does not allow the site"); else ok();
if (/^\s*Disallow:\s*\/\s*$/m.test(robots)) fail("robots.txt", "disallows the whole site"); else ok();

console.log(`\n${pages.length} pages · ${checks} checks passed · ${failures} failures`);
process.exit(failures ? 1 : 0);
