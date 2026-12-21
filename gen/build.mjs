/* BSVI Technology site — static build.
 * Run from the repository root:  node gen/build.mjs
 * Reads src/, pages/, assets/ and writes the deployable site to ./site
 * No dependencies beyond Node 18+.
 */
import { writeFileSync, mkdirSync, cpSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { page, arrow, SITE, BASE_PATH } from "./shell.mjs";

const ROOT = process.cwd();
const OUT = join(ROOT, "site");

/* [source module, path written inside site/] */
const pages = [
  ["ar/index.mjs", "index.html"],
  ["ar/pvm.mjs", "products/pvm/index.html"],
  ["ar/lina.mjs", "products/lina/index.html"],
  ["ar/about.mjs", "about.html"],
  ["ar/contact.mjs", "contact.html"],
  ["ar/request.mjs", "request.html"],
  ["ar/privacy.mjs", "privacy.html"],
  ["ar/industries.mjs", "industries.html"],
  ["ar/security.mjs", "security.html"],
  ["ar/resources.mjs", "resources.html"],
  ["ar/glossary.mjs", "glossary.html"],
  ["en/index.mjs", "en/index.html"],
  ["en/pvm.mjs", "en/products/pvm/index.html"],
  ["en/lina.mjs", "en/products/lina/index.html"],
  ["en/about.mjs", "en/about.html"],
  ["en/contact.mjs", "en/contact.html"],
  ["en/request.mjs", "en/request.html"],
  ["en/privacy.mjs", "en/privacy.html"],
  ["en/industries.mjs", "en/industries.html"],
  ["en/security.mjs", "en/security.html"],
  ["en/resources.mjs", "en/resources.html"],
  ["en/glossary.mjs", "en/glossary.html"],
];

/* The product sections have had two addresses before this one. They started at
 * /pvm.html and /lina.html, then moved to /pvm/ and /lina/. Those bare paths now
 * belong to the two applications, so the sections live under /products/, and
 * every earlier address keeps working as a redirect: links people saved, shared
 * or printed still land on the right section, and search engines are pointed at
 * the new address.
 *
 * The two stubs at pvm/index.html and lina/index.html are placeholders for the
 * applications. Once an app is deployed to its own path it replaces its stub,
 * and these two entries should be dropped from the build. */
const redirects = [
  ["pvm.html", "products/pvm/", "ar", "PVM"],
  ["lina.html", "products/lina/", "ar", "Lina"],
  ["en/pvm.html", "products/pvm/", "en", "PVM"],
  ["en/lina.html", "products/lina/", "en", "Lina"],
  ["pvm/index.html", "products/pvm/", "ar", "PVM"],
  ["lina/index.html", "products/lina/", "ar", "Lina"],
  ["en/pvm/index.html", "products/pvm/", "en", "PVM"],
  ["en/lina/index.html", "products/lina/", "en", "Lina"],
];

function put(path, content) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

rmSync(OUT, { recursive: true, force: true });

for (const [mod, out] of pages) {
  const m = await import(join(ROOT, "pages", mod));
  put(join(OUT, out), m.default());
  console.log("built", out);
}

/* ---------- redirects from the old product addresses ---------- */
const THEME_SCRIPT = `<script>(function(){try{var s=localStorage.getItem("bsvi-theme");var m=window.matchMedia("(prefers-color-scheme: dark)");var t=s||(m.matches?"dark":"light");document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","light");}})();</script>`;

for (const [from, toAbs, lang, name] of redirects) {
  const dir = lang === "ar" ? "" : "en/";
  /* The stub links to its target relative to its own directory, so it works
   * wherever the site is served from. */
  const up = "../".repeat(from.split("/").length - 1);
  const to = up + toAbs;
  const canonical = `${SITE}/${dir}${toAbs}`;
  const altAr = `${SITE}/${toAbs}`;
  const altEn = `${SITE}/en/${toAbs}`;
  const title = lang === "ar" ? `${name} — صفحة اتغيرت | BSVI Technology` : `${name} — this page moved | BSVI Technology`;
  const desc = lang === "ar"
    ? `قسم ${name} بقى على عنوان جديد تحت أقسام المنتجات في موقع BSVI Technology.`
    : `The ${name} section has moved to its new address under products on the BSVI Technology site.`;
  const say = lang === "ar"
    ? `قسم ${name} بقى على عنوان جديد. لو الصفحة ما فتحتش لوحدها، دوس على اللينك.`
    : `The ${name} section is at a new address. If the page does not open by itself, follow the link.`;
  const back = lang === "ar" ? "الرئيسية" : "Home";
  put(join(OUT, from), `<!DOCTYPE html>
<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="noindex,follow">
<meta http-equiv="refresh" content="0; url=${to}">
${THEME_SCRIPT}
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="ar" href="${altAr}">
<link rel="alternate" hreflang="en" href="${altEn}">
<link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="BSVI Technology">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}/assets/img/og-cover.png">
<script>location.replace("${to}" + location.hash);</script>
</head>
<body>
<main id="main" style="font-family:system-ui,sans-serif;max-width:34rem;margin:18vh auto;padding:0 1.2rem;line-height:1.7">
<h1 style="font-size:1.3rem">${say}</h1>
<p><a href="${to}">${name}</a> · <a href="${up}index.html">${back}</a></p>
</main>
</body>
</html>
`);
  console.log("built", from, "→", to);
}

/* ---------- 404 ---------- */
const body404 = `
<section class="phero">
  <div class="wrap" style="text-align:center;max-width:720px">
    <p class="mono" style="color:var(--accent)">404</p>
    <h1 style="margin-top:14px">الصفحة مش موجودة</h1>
    <p class="lede" style="margin:16px auto 0">يمكن اللينك قديم أو اتكتب غلط. ارجع للرئيسية، أو شوف منتجاتنا.</p>
    <p class="lede" style="margin:8px auto 0;font-size:.95rem">This page does not exist. <a href="${BASE_PATH}/en/index.html" style="color:var(--accent)">English site</a></p>
    <div class="btn-row" style="justify-content:center;margin-top:26px">
      <a class="btn btn-solid" href="${BASE_PATH}/index.html">الرئيسية ${arrow}</a>
      <a class="btn btn-line" href="${BASE_PATH}/products/pvm/">قسم PVM ${arrow}</a>
      <a class="btn btn-line" href="${BASE_PATH}/products/lina/">قسم Lina ${arrow}</a>
    </div>
  </div>
</section>`;
put(join(OUT, "404.html"), page({
  lang: "ar", file: "404.html", navKey: "none", noindex: true,
  title: "الصفحة مش موجودة | BSVI Technology",
  desc: "الصفحة اللي بتدور عليها مش موجودة على موقع BSVI Technology.",
  body: body404,
}));

/* ---------- robots + sitemap ---------- */
put(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

/* A page written as a directory gets its directory address in the sitemap. */
const urlFor = (out) => `${SITE}/${out.replace(/index\.html$/, "")}`;
const arTwin = (out) => (out.startsWith("en/") ? out.slice(3) : out);
const enTwin = (out) => (out.startsWith("en/") ? out : `en/${out}`);
const today = new Date().toISOString().slice(0, 10);
put(join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(([, out]) => {
  return `  <url><loc>${urlFor(out)}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="ar" href="${urlFor(arTwin(out))}"/><xhtml:link rel="alternate" hreflang="en" href="${urlFor(enTwin(out))}"/></url>`;
}).join("\n")}
</urlset>
`);

/* ---------- stylesheet: part 1 + part 2 + product sections, then static assets ---------- */
put(join(OUT, "assets/style.css"),
  readFileSync(join(ROOT, "src/style.1.css"), "utf8") + "\n" +
  readFileSync(join(ROOT, "src/style.2.css"), "utf8") + "\n" +
  readFileSync(join(ROOT, "src/style.3.css"), "utf8"));
put(join(OUT, "assets/app.js"), readFileSync(join(ROOT, "src/app.js"), "utf8"));
put(join(OUT, "assets/contact.js"), readFileSync(join(ROOT, "assets/contact.js"), "utf8"));

for (const dir of ["fonts", "img", "files", "brand"]) {
  cpSync(join(ROOT, "assets", dir), join(OUT, "assets", dir), { recursive: true });
}
cpSync(join(ROOT, "assets/brand/favicon.svg"), join(OUT, "assets/favicon.svg"));

/* Pages serves the uploaded artifact as-is; .nojekyll also keeps a plain
 * branch deploy from running the files through Jekyll. */
put(join(OUT, ".nojekyll"), "");

console.log("done: site/ written");
