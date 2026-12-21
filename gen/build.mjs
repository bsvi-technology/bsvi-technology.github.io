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

const pages = [
  ["ar/index.mjs", ""],
  ["ar/pvm.mjs", ""],
  ["ar/lina.mjs", ""],
  ["ar/about.mjs", ""],
  ["ar/contact.mjs", ""],
  ["ar/request.mjs", ""],
  ["ar/privacy.mjs", ""],
  ["ar/industries.mjs", ""],
  ["ar/security.mjs", ""],
  ["ar/resources.mjs", ""],
  ["ar/glossary.mjs", ""],
  ["en/index.mjs", "en/"],
  ["en/pvm.mjs", "en/"],
  ["en/lina.mjs", "en/"],
  ["en/about.mjs", "en/"],
  ["en/contact.mjs", "en/"],
  ["en/request.mjs", "en/"],
  ["en/privacy.mjs", "en/"],
  ["en/industries.mjs", "en/"],
  ["en/security.mjs", "en/"],
  ["en/resources.mjs", "en/"],
  ["en/glossary.mjs", "en/"],
];

function put(path, content) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

rmSync(OUT, { recursive: true, force: true });

for (const [mod, dir] of pages) {
  const m = await import(join(ROOT, "pages", mod));
  const html = m.default();
  const file = mod.split("/")[1].replace(".mjs", ".html");
  put(join(OUT, dir, file), html);
  console.log("built", join(dir, file));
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
      <a class="btn btn-line" href="${BASE_PATH}/pvm.html">PVM ${arrow}</a>
      <a class="btn btn-line" href="${BASE_PATH}/lina.html">Lina ${arrow}</a>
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

const urls = pages
  .map(([mod, dir]) => `${dir}${mod.split("/")[1].replace(".mjs", ".html")}`)
  .map((f) => `${SITE}/${f}`);
const today = new Date().toISOString().slice(0, 10);
put(join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => {
  const ar = u.includes("/en/") ? u.replace("/en/", "/") : u;
  const en = u.includes("/en/") ? u : u.replace(`${SITE}/`, `${SITE}/en/`);
  return `  <url><loc>${u}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="ar" href="${ar}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/></url>`;
}).join("\n")}
</urlset>
`);

/* ---------- stylesheet: part 1 + part 2, then static assets ---------- */
put(join(OUT, "assets/style.css"),
  readFileSync(join(ROOT, "src/style.1.css"), "utf8") + "\n" + readFileSync(join(ROOT, "src/style.2.css"), "utf8"));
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
