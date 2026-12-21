import { page, arrow, frame } from "../../gen/shell.mjs";

const APP = "https://lina-qaema.surge.sh/";
const SAMPLE = "https://lina-qaema.surge.sh/sample/lina-deed-sample-ar.pdf";

const body = `
<section class="phero phero--lina">
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span><span>Lina</span></nav>
    <div class="phero-grid">
      <div class="reveal">
        <div class="phero-lockup"><span class="dual-logo"><img class="logo-main" src="../assets/brand/lina-logo.svg" alt="Lina — Wedding List" width="240" height="40"><img class="logo-ink" src="../assets/brand/lina-logo-ink.svg" alt="" aria-hidden="true" width="240" height="40"></span></div>
        <h1>The wedding list, from the first item to the last pound.</h1>
        <p class="lede">Lina is a free app for brides and grooms. It keeps every item in one place, updates the budget on its own, tracks gold by weight and karat, and keeps warranties with photos and alerts. At the end it produces a formal contents list generated from your own data.</p>
        <div class="btn-row phero-actions">
          <a class="btn btn-solid" href="${APP}" target="_blank" rel="noopener">Open the app ${arrow}</a>
          <a class="btn btn-line" href="#install">How to install it ${arrow}</a>
        </div>
        <div class="hero-meta">
          <span>Free, in full</span>
          <span>No advertising</span>
          <span>Works offline</span>
        </div>
      </div>
      <div class="reveal" style="display:flex;justify-content:center">
        <div class="phone">
          <img src="../assets/img/lina-mobile.png" alt="The Lina app on a phone screen" width="390" height="844" loading="lazy" decoding="async">
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">01 — What Lina does</p>
      <h2>Instead of spreadsheets, notebooks and photos on WhatsApp</h2>
      <p class="lede">Preparation runs for months and involves more than one person. Lina keeps every item, every pound and every warranty in one place, and everyone knows what they are responsible for.</p>
    </div>
    <ol class="nlist reveal">
      <li><span class="n">01</span><div><h3>Ready-made items for each section</h3><p>Kitchen, appliances, furnishings, bathroom, finishing, gold. Pick from the list or add your own; quantities are counted for you.</p></div></li>
      <li><span class="n">02</span><div><h3>A budget that updates itself</h3><p>Total of the items, what has been paid, what remains, and what is left of the budget — separate figures so nothing gets confused.</p></div></li>
      <li><span class="n">03</span><div><h3>Gold by weight and karat</h3><p>Enter grams and karat (18, 21 or 24); the app values it at your own price and shows total weight per karat.</p></div></li>
      <li><span class="n">04</span><div><h3>Warranties with photos and alerts</h3><p>Upload the warranty photo, record its number, and get an alert before it expires. Every price change is logged.</p></div></li>
      <li><span class="n">05</span><div><h3>An owner for each item</h3><p>Every item belongs to the bride, the groom, or both, with totals split per person so nothing is ambiguous.</p></div></li>
      <li><span class="n">06</span><div><h3>A contents-list PDF</h3><p>A formatted sheet in the usual order of an Egyptian contents list (قائمة منقولات), ready to review with a lawyer, to print, or to send on WhatsApp.</p></div></li>
      <li><span class="n">07</span><div><h3>Your partner, linked by code</h3><p>Link your partner's account with a code, see the same list, and every change records who made it and when.</p></div></li>
      <li><span class="n">08</span><div><h3>A merchant directory by city</h3><p>A merchant section ordered by governorate and distance, so you look nearby instead of asking in group chats.</p></div></li>
      <li><span class="n">09</span><div><h3>Deposits and the road ahead</h3><p>A deposit log with refund terms, and an "our journey" section that gathers the steps after the wedding in one order.</p></div></li>
    </ol>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">02 — Inside the app</p>
      <h2>What Lina looks like</h2>
      <p class="lede">Screenshots from the app itself: the list, the budget, the contents list and the merchant directory.</p>
    </div>
    <div class="shots">
      <div class="shot reveal">${frame({ src: "../assets/img/lina-app-home.png", alt: "App home: budget and items by section", url: "lina-qaema · home", w: 1600, h: 813, caption: `<b>Home</b><span>The budget and what is left of it, the list total, and your items by section.</span>` })}</div>
      <div class="shot reveal">${frame({ src: "../assets/img/lina-app-doc.png", alt: "Contents list: readiness check and save/download actions", url: "lina-qaema · contents list", w: 1600, h: 813, caption: `<b>Contents list</b><span>A readiness check on the sheet, with save, print and PDF below it.</span>` })}</div>
      <div class="shot reveal">${frame({ src: "../assets/img/lina-app-market.png", alt: "Merchants: directory ordered by governorate and distance", url: "lina-qaema · merchants", w: 1600, h: 813, caption: `<b>Merchants</b><span>A directory ordered by governorate and distance: movers, furniture, home appliances.</span>` })}</div>
      <div class="shot reveal">${frame({ src: "../assets/img/lina-app-journey.png", alt: "Our journey: steps after the wedding", url: "lina-qaema · our journey", w: 1600, h: 813, caption: `<b>Our journey</b><span>Steps after the wedding: taking over the home, changing address, insurance, medical file.</span>` })}</div>
    </div>
  </div>
</section>

<section class="section" id="install">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">03 — Install and files</p>
      <h2>The app, and files you can use from day one</h2>
      <p class="lede">The app installs from the browser on your phone. Alongside it: a spreadsheet for Excel or WPS, and a PDF sample of the contents list, in case you would rather work on a computer or see the shape before you start.</p>
    </div>
    <div class="grid g3">
      <article class="card reveal">
        <div class="card-top"><span class="badge">PWA</span></div>
        <h3>The app on your phone</h3>
        <p>A web app that installs to the home screen, with no app store and no subscription. Runs on Android and iPhone.</p>
        <ul class="flist">
          <li>Open the link on your phone: Chrome on Android, Safari on iPhone.</li>
          <li>Android: browser menu, "Add to home screen". iPhone: share button, then "Add to Home Screen".</li>
          <li>Open the icon and create an account if you want the list saved on the server.</li>
        </ul>
        <div class="card-foot"><a class="link-arrow" href="${APP}" target="_blank" rel="noopener">Open the app ${arrow}</a></div>
      </article>
      <article class="card reveal">
        <div class="card-top"><span class="badge">Excel / WPS</span></div>
        <h3>The preparation list — Excel file</h3>
        <p>A ready file with 100 preparation items across 7 sheets: the list, the budget, warranty tracking, and prices for 201 brands. Opens in WPS Office or Excel.</p>
        <ul class="flist">
          <li>Download it; it saves to your Downloads folder.</li>
          <li>No WPS Office? Get it from the App Store or Google Play — it is free.</li>
          <li>Open the file from your file manager and choose "Open with WPS Office".</li>
        </ul>
        <div class="card-foot"><a class="link-arrow" href="../assets/files/Lina-Wedding-List-WPS.xlsx" download>Download the file (xlsx · 76KB) ${arrow}</a></div>
      </article>
      <article class="card reveal">
        <div class="card-top"><span class="badge">PDF</span></div>
        <h3>Contents-list sample</h3>
        <p>A two-page Arabic sample in the usual order of a contents list, so you can see the shape before you generate your own from the app.</p>
        <ul class="flist">
          <li>Open the link; the file displays in the browser or downloads.</li>
          <li>Review it with the other party and note what changes.</li>
          <li>Then generate the real sheet inside the app, from your own items.</li>
        </ul>
        <div class="card-foot"><a class="link-arrow" href="${SAMPLE}" target="_blank" rel="noopener">Open the sample (PDF · 2 pages) ${arrow}</a></div>
      </article>
    </div>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="grid g2" style="gap:clamp(24px,4vw,60px);align-items:start">
      <div class="reveal">
        <p class="eyebrow">04 — Privacy and price</p>
        <h2 style="margin-top:14px">Free, no ads, and your data stays yours</h2>
        <p class="lede" style="margin-top:16px">The app is free in full: no subscription, no advertising. An account is optional. If you sign up, your list is saved on the server under your account and every account is isolated. If you do not, your data stays on your phone.</p>
        <p class="lede" style="margin-top:14px">It opens and works without a connection, and uploads your changes as soon as you are back online.</p>
      </div>
      <ul class="checks reveal">
        <li><span class="tick"></span><span><b>No subscription:</b> no paid tier, no limit on the number of items.</span></li>
        <li><span class="tick"></span><span><b>No ads:</b> no advertising and no selling of data.</span></li>
        <li><span class="tick"></span><span><b>Isolated accounts:</b> each account has its own list, and no one sees another's.</span></li>
        <li><span class="tick"></span><span><b>Works offline:</b> open the app and add items with no connection.</span></li>
      </ul>
    </div>
    <div class="note reveal" style="margin-top:clamp(26px,4vw,44px)">
      <span class="dot"></span>
      <span><b>Important:</b> the contents list the app produces is an organising draft between the two parties, to be reviewed, signed and notarised. Printing it alone does not make it an official document; if you need one, consult an Egyptian lawyer.</span>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">05 — Questions</p>
      <h2>Before you start</h2>
    </div>
    <div class="faq reveal">
      <details><summary>Do I need to download it from a store?</summary><div class="a">No. Lina is a web app that installs to your home screen from the browser and opens like any app. No store, no subscription.</div></details>
      <details><summary>Where is my data kept?</summary><div class="a">If you create an account, your list is saved on the server under that account, isolated from every other account. If you do not, your data stays on your phone.</div></details>
      <details><summary>Is the contents list an official document?</summary><div class="a">No. It is an organising draft between the two parties, to be reviewed, signed and notarised. Printing it alone does not make it official.</div></details>
      <details><summary>Can I share the list with my partner?</summary><div class="a">Yes, from "add partner": enter their name and phone, they receive a code, and once they enter it the two accounts are linked, the list syncs, and every change is logged.</div></details>
    </div>
  </div>
</section>

<section class="cta-band">
  <div class="wrap cta-inner reveal">
    <h2>Start your list from your phone</h2>
    <p>Open Lina, add it to your home screen, and start from the ready-made items or from your own.</p>
    <div class="btn-row">
      <a class="btn btn-solid" href="${APP}" target="_blank" rel="noopener">Open the app ${arrow}</a>
      <a class="btn btn-line" href="contact.html">Send us feedback ${arrow}</a>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "en",
    file: "lina.html",
    navKey: "lina",
    title: "Lina — the wedding preparation list | BSVI Technology",
    desc: "Lina is a free wedding-preparation app: items, budget, gold and warranties in one list, a contents-list PDF, and it works offline on your phone.",
    body,
    jsonld: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Lina","url":"https://lina-qaema.surge.sh/","applicationCategory":"LifestyleApplication","operatingSystem":"Web","inLanguage":["en","ar"],"description":"A wedding preparation list for you and your partner: budget, purchases, the manqulat list and warranties in one place.","publisher":{"@type":"Organization","name":"BSVI Technology","url":"https://bassem-moustafa-eg.github.io/bsvi-site/"}}</script>`,
  });
}
