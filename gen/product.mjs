/* Product sections: /products/pvm/ and /products/lina/, Arabic and English.
 *
 * Each product is a section of the site, not a page inside the company
 * brochure: its own header, navigation, colour, type treatment, hero and
 * footer, with a standing line back to BSVI Technology. The company shell in
 * ./shell.mjs stays what it is; nothing here is used by company pages.
 */
import { SITE, arrow } from "./shell.mjs";

/* Where the product sections sit under each language root. The bare /pvm/ and
 * /lina/ addresses belong to the two applications themselves, so the marketing
 * sections live one level down, under /products/. */
export const SECTION = "products";

/* Where each product's own build lives. One place, so a moved address is one edit. */
export const PRODUCTS = {
  pvm: {
    name: "PVM",
    logo: "pvm-logo",
    logoW: 281,
    logoH: 40,
    app: "https://bassem-moustafa-eg.github.io/bsvi-demo/",
    appLabel: { ar: "افتح النسخة التجريبية", en: "Open the demo" },
  },
  lina: {
    name: "Lina",
    logo: "lina-logo",
    logoW: 221,
    logoH: 40,
    app: "https://lina-qaema.surge.sh/",
    appLabel: { ar: "افتح التطبيق", en: "Open the app" },
  },
};

const OTHER = { pvm: "lina", lina: "pvm" };

const T = {
  ar: {
    skip: "تخطَّ إلى المحتوى",
    menu: "قائمة القسم",
    theme: "تبديل الوضع الليلي",
    themeOn: "التبديل إلى الوضع النهاري",
    langTitle: "English version",
    langLabel: "EN",
    by: "من",
    company: "BSVI Technology",
    companyNote: "الشركة اللي بتطوّر المنتج",
    home: "كل منتجات BSVI",
    productNav: "أقسام الصفحة",
    footProduct: "في القسم",
    footCompany: "الشركة",
    footAccess: "الوصول",
    footAbout: "عن الشركة والمنهج",
    footContact: "تواصل معنا",
    footRequest: "طلب عرض للمؤسسة",
    footPrivacy: "سياسة الخصوصية",
    footSecurity: "الأمان والثقة",
    footAll: "موقع BSVI Technology",
    footOther: (o) => `قسم ${o}`,
    rights: "جميع الحقوق محفوظة.",
    credit: "تصميم وتطوير: BSVI Technology",
    productOf: (n) => `${n} منتج من BSVI Technology`,
    productOfLine:
      "منصة ذكاء أعمال للمؤسسات، وتطبيق لتجهيز الجواز للأفراد — الاتنين من نفس الشركة، وكل واحد بمشكلته وقسمه المستقل.",
    other: "المنتج التاني",
    email: "البريد",
    mailNote: "الاستفسارات والدعم",
  },
  en: {
    skip: "Skip to content",
    menu: "Section menu",
    theme: "Toggle dark mode",
    themeOn: "Switch to light mode",
    langTitle: "النسخة العربية",
    langLabel: "AR",
    by: "by",
    company: "BSVI Technology",
    companyNote: "The company that builds it",
    home: "All BSVI products",
    productNav: "On this page",
    footProduct: "In this section",
    footCompany: "Company",
    footAccess: "Access",
    footAbout: "About and method",
    footContact: "Contact us",
    footRequest: "Request a demo",
    footPrivacy: "Privacy policy",
    footSecurity: "Security and trust",
    footAll: "BSVI Technology site",
    footOther: (o) => `${o} section`,
    rights: "All rights reserved.",
    credit: "Designed and built by BSVI Technology",
    productOf: (n) => `${n} is a product of BSVI Technology`,
    productOfLine:
      "A business-intelligence platform for organisations and a wedding-preparation app for people, from the same company, each with its own problem and its own section.",
    other: "The other product",
    email: "Email",
    mailNote: "Enquiries and support",
  },
};

const THEME_SCRIPT = `<script>(function(){try{var s=localStorage.getItem("bsvi-theme");var m=window.matchMedia("(prefers-color-scheme: dark)");var t=s||(m.matches?"dark":"light");document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","light");}})();</script>`;

const TOGGLE = (lang) => `<button class="theme-toggle" id="themeToggle" type="button" aria-label="${T[lang].theme}" aria-pressed="false">
        <svg class="icon-sun" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="4" stroke="currentColor" stroke-width="1.6"/><path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M15.8 4.2l-1.4 1.4M5.6 14.4l-1.4 1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        <svg class="icon-moon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.5 12.4A7 7 0 0 1 7.6 3.5a7 7 0 1 0 8.9 8.9Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
      </button>`;

const BSVI_MARK = `<svg class="bsvi-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect x="4.6" y="5.6" width="7.4" height="7.4" rx="2" fill="currentColor"/><rect x="4.6" y="16.3" width="7.4" height="7.4" rx="2" fill="currentColor"/><rect x="4.6" y="27" width="7.4" height="7.4" rx="2" fill="currentColor"/><path d="M14.6 9.4 28.4 19.8M14.6 20h13.8M14.6 30.6 28.4 20.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`;

/* Product logo pair: the light-text file for dark mode, the ink file for light. */
function productLogo(base, p, alt, cls = "") {
  return `<span class="dual-logo${cls ? " " + cls : ""}"><img class="logo-main" src="${base}assets/brand/${p.logo}.svg" alt="${alt}" width="${p.logoW}" height="${p.logoH}"><img class="logo-ink" src="${base}assets/brand/${p.logo}-ink.svg" alt="" aria-hidden="true" width="${p.logoW}" height="${p.logoH}"></span>`;
}

export function productPage({
  key,
  lang,
  title,
  desc,
  body,
  jsonld = "",
  nav = [],
  cta,
  navKey = "",
}) {
  const p = PRODUCTS[key];
  const t = T[lang];
  const other = lang === "ar" ? "en" : "ar";
  const dir = lang === "ar" ? "rtl" : "ltr";
  /* /products/pvm/index.html sits two levels down, the English twin three. */
  const seg = `${SECTION}/${key}`;
  const base = lang === "ar" ? "../../" : "../../../";
  const canonical = lang === "ar" ? `${SITE}/${seg}/` : `${SITE}/en/${seg}/`;
  const altAr = `${SITE}/${seg}/`;
  const altEn = `${SITE}/en/${seg}/`;
  const otherHref = lang === "ar" ? `${base}en/${seg}/` : `${base}${seg}/`;
  const companyHref = `${base}index.html`;
  const otherKey = OTHER[key];
  const otherName = PRODUCTS[otherKey].name;
  const otherHrefSection = lang === "ar" ? `${base}${SECTION}/${otherKey}/` : `${base}en/${SECTION}/${otherKey}/`;

  const navItems = nav
    .map(([href, label, k]) => `<a href="${href}"${k === navKey ? ' class="active" aria-current="true"' : ""}>${label}</a>`)
    .join("\n          ");

  const header = `<a class="skip" href="#main">${t.skip}</a>
<header class="phead">
  <div class="wrap phead-in">
    <div class="pbrand">
      <a class="plogo" href="./" aria-label="${p.name}">${productLogo(base, p, p.name)}</a>
      <a class="pby" href="${companyHref}" title="${t.companyNote}">
        ${BSVI_MARK}<span class="pby-t">${t.by} <b>${t.company}</b></span>
      </a>
    </div>
    <div class="pnav-actions">
      ${TOGGLE(lang)}
      <button class="burger" id="burger" type="button" aria-label="${t.menu}" aria-expanded="false" aria-controls="navLinks">
        <span></span><span></span><span></span>
      </button>
      <nav class="pnav" id="navLinks" aria-label="${t.productNav}">
        ${navItems}
        <a class="pnav-lang" href="${otherHref}" hreflang="${other}" lang="${other}" dir="${other === "ar" ? "rtl" : "ltr"}" title="${t.langTitle}">${t.langLabel}</a>
        <a class="pnav-cta" href="${cta.href}"${cta.external ? ' target="_blank" rel="noopener"' : ""}>${cta.label}${arrow}</a>
      </nav>
    </div>
  </div>
</header>`;

  const footer = `<footer class="pfoot">
  <div class="wrap">
    <div class="pfoot-top">
      <div class="pfoot-brand">
        ${productLogo(base, p, p.name)}
        <p>${t.productOf(p.name)}. ${t.productOfLine}</p>
      </div>
      <div class="pfoot-col">
        <h4>${t.footProduct}</h4>
        ${nav.map(([href, label]) => `<a href="${href}">${label}</a>`).join("\n        ")}
      </div>
      <div class="pfoot-col">
        <h4>${t.footCompany}</h4>
        <a href="${companyHref}">${t.footAll}</a>
        <a href="${base}about.html">${t.footAbout}</a>
        <a href="${base}contact.html">${t.footContact}</a>
        <a href="${base}request.html">${t.footRequest}</a>
        <a href="${base}security.html">${t.footSecurity}</a>
        <a href="${base}privacy.html">${t.footPrivacy}</a>
      </div>
      <div class="pfoot-col">
        <h4>${t.footAccess}</h4>
        <a class="ext" href="${p.app}" target="_blank" rel="noopener">${p.appLabel[lang]}${EXT}</a>
        <a href="${otherHrefSection}">${t.footOther(otherName)}</a>
        <a href="mailto:technologybsvi@gmail.com">technologybsvi@gmail.com</a>
        <span>${t.mailNote}</span>
      </div>
    </div>
    <div class="pfoot-bottom">
      <span>© <span data-year>2026</span> BSVI Technology. ${t.rights}</span>
      <span class="tag">${t.credit}</span>
    </div>
  </div>
</footer>`;

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}" class="prod-doc">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#fbfbf8">
${THEME_SCRIPT}
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="ar" href="${altAr}">
<link rel="alternate" hreflang="en" href="${altEn}">
<link rel="alternate" hreflang="x-default" href="${altAr}">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}assets/img/apple-touch-icon.png">
<link rel="stylesheet" href="${base}assets/style.css">
<meta property="og:type" content="website">
<meta property="og:site_name" content="BSVI Technology">
<meta property="og:locale" content="${lang === "ar" ? "ar_EG" : "en_US"}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}/assets/img/og-cover.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${SITE}/assets/img/og-cover.png">
${jsonld}
</head>
<body class="prod prod-${key}">
${header}
<main id="main">
${body}
</main>
${footer}
<script src="${base}assets/app.js" defer></script>
</body>
</html>
`;
}

const EXT = `<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3.4 8.6 8.6 3.4M4.6 3.4h4v4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
