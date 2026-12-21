/* Page shell: shared head, header, footer. */
/* Where the site is published. GitHub Pages serves a project repository under a
 * subpath, so the origin and that subpath are kept apart: every absolute URL the
 * build writes (canonical, hreflang, og:image, sitemap, robots, the 404 links)
 * comes from SITE, and none of them may name the host the site left. */
export const SITE_ORIGIN = "https://bsvi-technology.github.io";
export const BASE_PATH = "";
export const SITE = SITE_ORIGIN + BASE_PATH;

const NAV = {
  ar: [
    ["index.html", "الرئيسية", "home"],
    ["products/pvm/", "PVM", "pvm"],
    ["products/lina/", "Lina", "lina"],
    ["industries.html", "القطاعات", "industries"],
    ["resources.html", "الموارد", "resources"],
    ["security.html", "الأمان", "security"],
    ["about.html", "عن الشركة", "about"],
  ],
  en: [
    ["index.html", "Home", "home"],
    ["products/pvm/", "PVM", "pvm"],
    ["products/lina/", "Lina", "lina"],
    ["industries.html", "Industries", "industries"],
    ["resources.html", "Resources", "resources"],
    ["security.html", "Security", "security"],
    ["about.html", "About", "about"],
  ],
};

const T = {
  ar: {
    contact: "تواصل معنا",
    langHref: (p) => `../${p}`,
    langLabel: "AR",
    langTitle: "النسخة العربية",
    menu: "القائمة",
    skip: "تخطَّ إلى المحتوى",
    footTag: "نبني منصات قرار للمؤسسات متعددة الفروع، وبرامج يومية بسيطة للأفراد. عربي أولًا، وبيانات معتمدة.",
    footProducts: "المنتجات",
    footCompany: "الشركة",
    footPvm: "PVM — ذكاء الأعمال",
    footLina: "Lina — تجهيز الجواز",
    footDemo: "النسخة التجريبية من PVM",
    footLinaSite: "موقع Lina",
    footAbout: "عن الشركة والمنهج",
    footIndustries: "القطاعات",
    footResources: "الموارد والمصطلحات",
    footSecurity: "الأمان والثقة",
    footContact: "تواصل معنا",
    footPrivacy: "سياسة الخصوصية",
    footMailNote: "الاستفسارات والعروض",
    rights: "جميع الحقوق محفوظة.",
    credit: "تصميم وتطوير: BSVI Technology",
  },
  en: {
    contact: "Contact us",
    langHref: (p) => `../${p}`,
    langLabel: "EN",
    langTitle: "English version",
    menu: "Menu",
    skip: "Skip to content",
    footTag: "We build decision platforms for multi-branch organisations, and simple everyday apps for people. Arabic-first, with governed data.",
    footProducts: "Products",
    footCompany: "Company",
    footPvm: "PVM — business intelligence",
    footLina: "Lina — wedding preparation",
    footDemo: "PVM demo environment",
    footLinaSite: "Lina site",
    footAbout: "About and method",
    footIndustries: "Industries",
    footResources: "Resources and glossary",
    footSecurity: "Security and trust",
    footContact: "Contact us",
    footPrivacy: "Privacy policy",
    footMailNote: "Enquiries and quotes",
    rights: "All rights reserved.",
    credit: "Designed and built by BSVI Technology",
  },
};

const THEME_SCRIPT = `<script>(function(){try{var s=localStorage.getItem("bsvi-theme");var m=window.matchMedia("(prefers-color-scheme: dark)");var t=s||(m.matches?"dark":"light");document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","light");}})();</script>`;

export function dualLogo(base, name, alt, w, h) {
  return `<span class="dual-logo"><img class="logo-main" src="${base}assets/brand/${name}-logo.svg" alt="${alt}" width="${w}" height="${h}"><img class="logo-ink" src="${base}assets/brand/${name}-logo-ink.svg" alt="" aria-hidden="true" width="${w}" height="${h}"></span>`;
}

const TOGGLE = (lang) => `<button class="theme-toggle" id="themeToggle" type="button" aria-label="${lang === "ar" ? "تبديل الوضع الليلي" : "Toggle dark mode"}" aria-pressed="false">
      <svg class="icon-sun" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="4" stroke="currentColor" stroke-width="1.6"/><path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M15.8 4.2l-1.4 1.4M5.6 14.4l-1.4 1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      <svg class="icon-moon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.5 12.4A7 7 0 0 1 7.6 3.5a7 7 0 1 0 8.9 8.9Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
    </button>`;

const ARROW = `<svg class="ico" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const arrow = ARROW;

const EXT = `<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3.4 8.6 8.6 3.4M4.6 3.4h4v4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function page({ lang = "ar", file, title, desc, navKey, body, ogType = "website", jsonld = "", form = false, noindex = false }) {
  const t = T[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const base = lang === "ar" ? "" : "../";
  const en = lang === "ar" ? "en/" : "";
  const canonical = lang === "ar" ? `${SITE}/${file}` : `${SITE}/en/${file}`;
  // The switcher offers the other language, not this one: it names it and links
  // to the same page on the other side. A 404 has no twin, so it goes home.
  const other = lang === "ar" ? "en" : "ar";
  const ot = T[other];
  const otherHref = file === "404.html" ? (other === "en" ? "en/index.html" : "../index.html") : other === "en" ? `en/${file}` : `../${file}`;
  const altAr = `${SITE}/${file}`;
  const altEn = `${SITE}/en/${file}`;

  const navItems = NAV[lang].map(([href, label, key]) =>
    `<a href="${href}"${key === navKey ? ' class="active" aria-current="page"' : ""}>${label}</a>`).join("\n      ");

  const header = `<a class="skip" href="#main">${t.skip}</a>
<header class="site-header">
  <div class="wrap nav">
    <a class="brand" href="index.html" aria-label="BSVI Technology">
      <img class="logo-dark" src="${base}assets/brand/bsvi-logo.svg" alt="BSVI Technology" width="230" height="40">
      <img class="logo-light" src="${base}assets/brand/bsvi-logo-ink.svg" alt="BSVI Technology" width="230" height="40">
    </a>
    <div class="nav-actions">
      ${TOGGLE(lang)}
      <button class="burger" id="burger" type="button" aria-label="${t.menu}" aria-expanded="false" aria-controls="navLinks">
        <span></span><span></span><span></span>
      </button>
      <nav class="nav-links" id="navLinks" aria-label="${t.menu}">
        ${navItems}
        <a class="nav-lang" href="${otherHref}" hreflang="${other}" lang="${other}" dir="${other === "ar" ? "rtl" : "ltr"}" title="${t.langTitle}">${other === "en" ? "EN" : "AR"}</a>
        <a class="nav-cta${navKey === "contact" ? " active" : ""}" href="contact.html">${t.contact}</a>
      </nav>
    </div>
  </div>
</header>`;

  const footer = `<footer class="site-footer">
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-brand">
        <img class="logo-dark" src="${base}assets/brand/bsvi-logo.svg" alt="BSVI Technology" width="230" height="40">
        <img class="logo-light" src="${base}assets/brand/bsvi-logo-ink.svg" alt="BSVI Technology" width="230" height="40">
        <p>${t.footTag}</p>
      </div>
      <div class="foot-col">
        <h4>${t.footProducts}</h4>
        <a href="products/pvm/">${t.footPvm}</a>
        <a href="products/lina/">${t.footLina}</a>
        <a class="ext" href="https://bassem-moustafa-eg.github.io/bsvi-demo/" target="_blank" rel="noopener">${t.footDemo}${EXT}</a>
        <a class="ext" href="https://lina-qaema.surge.sh/" target="_blank" rel="noopener">${t.footLinaSite}${EXT}</a>
      </div>
      <div class="foot-col">
        <h4>${t.footCompany}</h4>
        <a href="about.html">${t.footAbout}</a>
        <a href="industries.html">${t.footIndustries}</a>
        <a href="resources.html">${t.footResources}</a>
        <a href="security.html">${t.footSecurity}</a>
        <a href="contact.html">${t.footContact}</a>
        <a href="request.html">${lang === "ar" ? "طلب عرض للمؤسسة" : "Request a demo"}</a>
        <a href="privacy.html">${t.footPrivacy}</a>
      </div>
      <div class="foot-col">
        <h4>${lang === "ar" ? "البريد" : "Email"}</h4>
        <a href="mailto:technologybsvi@gmail.com">technologybsvi@gmail.com</a>
        <span>${t.footMailNote}</span>
      </div>
    </div>
    <div class="foot-bottom">
      <span>© <span data-year>2026</span> BSVI Technology. ${t.rights}</span>
      <span class="tag">${t.credit}</span>
    </div>
  </div>
</footer>`;

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#fbfbf8">
${noindex ? `<meta name="robots" content="noindex">` : ""}
${THEME_SCRIPT}
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="ar" href="${altAr}">
<link rel="alternate" hreflang="en" href="${altEn}">
<link rel="alternate" hreflang="x-default" href="${altAr}">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}assets/img/apple-touch-icon.png">
<link rel="stylesheet" href="${base}assets/style.css">
<meta property="og:type" content="${ogType}">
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
<body>
${header}
<main id="main">
${body}
</main>
${footer}
<script src="${base}assets/app.js" defer></script>
${form ? `<script src="${base}assets/contact.js" defer></script>` : ""}
</body>
</html>
`;
}

export function frame({ src, alt, url, w = 1280, h = 720, caption = "", eager = false }) {
  return `<figure class="frame-wrap">
  <div class="frame">
    <div class="frame-bar"><i></i><i></i><i></i><span class="url">${url}</span></div>
    <img src="${src}" alt="${alt}" width="${w}" height="${h}" loading="${eager ? "eager" : "lazy"}" decoding="async">
  </div>${caption ? `<figcaption class="fig-cap">${caption}</figcaption>` : ""}
</figure>`;
}
