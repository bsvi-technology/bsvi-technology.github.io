import { arrow, frame } from "../../gen/shell.mjs";
import { productPage } from "../../gen/product.mjs";

const APP = "/lina/";
const A = "../../../";

const NAV = [
  ["#product", "The app", "product"],
  ["#screens", "Screens", "screens"],
  ["#install", "Install", "install"],
  ["#privacy", "Privacy", "privacy"],
  ["#faq", "Questions", "faq"],
];

const body = `
<section class="phero2">
  <div class="wrap">
    <div class="phero2-in">
      <div class="phero2-copy reveal">
        <p class="pkicker"><span class="dot"></span>A free app · for the bride and the groom</p>
        <h1>The wedding list, from the first item to the last <em>pound</em>.</h1>
        <p class="lede">Lina is a free app for couples preparing to marry. Every item of the preparation sits in one list, the budget updates itself, gold is kept by weight and karat, warranties are kept as photos with reminders, and the formal list of possessions comes out of your real data at the end.</p>
        <div class="btn-row">
          <a class="btn btn-solid" href="${APP}" target="_blank" rel="noopener">Open the app ${arrow}</a>
          <a class="btn btn-line" href="#install">How to install it ${arrow}</a>
        </div>
        <div class="phero2-meta">
          <span>Free, in full</span>
          <span>No ads</span>
          <span>Works offline</span>
        </div>
      </div>
      <div class="phero2-fig reveal">
        <div class="phone">
          <img src="${A}assets/img/lina-mobile.png" alt="The Lina app on a phone screen" width="390" height="844" loading="eager" decoding="async">
        </div>
      </div>
    </div>
  </div>
</section>

<section class="psec" id="product">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">01 — What Lina does</p>
      <h2>Instead of spreadsheets, notebooks and photos on WhatsApp</h2>
      <p class="lede">Preparation runs for months and involves more than one person. Lina keeps every item, every pound and every warranty in one place, and everyone knows what is theirs.</p>
    </div>
    <ol class="plist reveal">
      <li><span class="n">01</span><div><h3>Ready-made items by section</h3><p>Kitchen, appliances, furnishings, bathroom, finishing, gold. Pick from the ready list or write your own, and the counts add up.</p></div></li>
      <li><span class="n">02</span><div><h3>A budget that updates itself</h3><p>The list total, what is paid, what is left, and what is left of the budget. Kept apart so nothing gets muddled.</p></div></li>
      <li><span class="n">03</span><div><h3>Gold by weight and karat</h3><p>Enter grams and karat (18, 21 or 24) and the app values it at your own price, with a total weight for each karat.</p></div></li>
      <li><span class="n">04</span><div><h3>Warranties as photos and reminders</h3><p>Upload the warranty photo, enter its number, and get a reminder before it expires, with a log of every price change.</p></div></li>
      <li><span class="n">05</span><div><h3>An owner for every item</h3><p>Each item belongs to the bride, the groom or both, with totals for each, so nobody has to guess.</p></div></li>
      <li><span class="n">06</span><div><h3>The list of possessions as a PDF</h3><p>A tidy document in the usual order of an Egyptian possession list, ready to review with a lawyer, to print, or to send on WhatsApp.</p></div></li>
      <li><span class="n">07</span><div><h3>A partner linked by code</h3><p>Link your partner's account with a code, both see the same list, and every change records who made it and when.</p></div></li>
      <li><span class="n">08</span><div><h3>A merchant directory by city</h3><p>A section for merchants ordered by governorate and distance, so you look near you instead of asking in group chats.</p></div></li>
      <li><span class="n">09</span><div><h3>Deposits and your journey</h3><p>A log for deposits and refund terms, and a journey section that gathers preparation and after-the-wedding steps in one order.</p></div></li>
    </ol>
  </div>
</section>

<section class="psec psec--wash" id="screens">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">02 — From the app</p>
      <h2>What Lina looks like</h2>
      <p class="lede">Screenshots from the app itself: the list, the budget, the possession list and the merchant directory.</p>
    </div>
    <div class="pshots">
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/lina-app-home.png`, alt: "Home inside the app: budget and items by section", url: "lina · home", w: 1600, h: 813, caption: `<b>Home</b><span>The budget and what is left of it, the list total, and your items by section.</span>` })}</div>
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/lina-app-doc.png`, alt: "The possession list: readiness check and the save and download buttons", url: "lina · possession list", w: 1600, h: 813, caption: `<b>Possession list</b><span>The readiness check, and under it the save, print and PDF buttons.</span>` })}</div>
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/lina-app-market.png`, alt: "Merchants and shops: a directory ordered by governorate and distance", url: "lina · merchants", w: 1600, h: 813, caption: `<b>Merchants</b><span>A directory ordered by governorate and distance: movers, furniture and home appliances.</span>` })}</div>
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/lina-app-journey.png`, alt: "Our journey: the steps after the wedding", url: "lina · our journey", w: 1600, h: 813, caption: `<b>Our journey</b><span>The steps after the wedding: taking the home, changing address, insurance and the medical file.</span>` })}</div>
    </div>
  </div>
</section>

<section class="psec" id="install">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">03 — Install and files</p>
      <h2>The app, and files you can use from day one</h2>
      <p class="lede">The app installs from the browser on a phone. With it come a preparation sheet for Excel or WPS and a possession-list sample PDF, if you would rather work on a computer or see the shape before you start.</p>
    </div>
    <div class="pcards">
      <article class="pcard reveal">
        <p class="pk">PWA</p>
        <h3>The app on your phone</h3>
        <p>A web app that installs to the home screen, with no app store and no subscription. Works on Android and iPhone.</p>
        <ul class="flist">
          <li>Open the link on your phone: Chrome on Android, Safari on iPhone.</li>
          <li>Android: choose "Add to home screen" from the browser menu. iPhone: the share button, then "Add to Home Screen".</li>
          <li>Open the icon and register an account if you want the list kept on the server.</li>
        </ul>
        <div class="card-foot"><a class="link-arrow" href="${APP}" target="_blank" rel="noopener">Open the app ${arrow}</a></div>
      </article>
      <article class="pcard reveal">
        <p class="pk">Excel / WPS</p>
        <h3>The preparation list — Excel file</h3>
        <p>A ready file with 100 preparation items across 7 sheets: the list, the budget, warranty tracking and prices for 201 brands. Opens in WPS Office or Excel.</p>
        <ul class="flist">
          <li>Download the file; it saves to your downloads folder.</li>
          <li>If WPS Office is not on your machine, install it from the App Store or Google Play; it is free.</li>
          <li>Open the file from your file manager and choose "Open with WPS Office".</li>
        </ul>
        <div class="card-foot"><a class="link-arrow" href="${A}assets/files/Lina-Wedding-List-WPS.xlsx" download>Download the file (xlsx · 76KB) ${arrow}</a></div>
      </article>
      <article class="pcard reveal">
        <p class="pk">PDF</p>
        <h3>The possession-list sample</h3>
        <p>An Arabic two-page sample in the usual order of an Egyptian possession list, so you can see the shape before producing it from your own data in the app.</p>
        <ul class="flist">
          <li>Open the link; the file shows in the browser or downloads to your device.</li>
          <li>Review it with the other party and note what you want to change.</li>
          <li>Then produce the document inside the app, from your real items.</li>
          <li>The names and amounts in it are fictional, for illustration only.</li>
        </ul>
        <div class="card-foot"><a class="link-arrow" href="${A}assets/files/lina-deed-sample-ar.pdf" target="_blank" rel="noopener">Open the sample (PDF · two pages) ${arrow}</a></div>
      </article>
    </div>
  </div>
</section>

<section class="psec psec--wash" id="privacy">
  <div class="wrap">
    <div class="grid g2 reveal" style="gap:clamp(24px,4vw,60px);align-items:start">
      <div>
        <p class="pnum">04 — Privacy and price</p>
        <h2 style="margin-top:14px">Free, no ads, and your data stays yours</h2>
        <p class="lede" style="margin-top:16px">The app is free in full, with no subscription and no ads. An account is optional: if you register, your list is kept on the server under your account and each account is isolated from the others. Without an account, your data stays on your device.</p>
        <p class="lede" style="margin-top:14px">The app opens and works without a connection, and what you changed uploads as soon as the connection returns.</p>
      </div>
      <ul class="checks">
        <li><span class="tick"></span><span><b>No subscription:</b> no paid tier and no limit on the number of items.</span></li>
        <li><span class="tick"></span><span><b>No ads:</b> no advertising and no selling of data.</span></li>
        <li><span class="tick"></span><span><b>Isolated accounts:</b> each account has its own list, and nobody sees anyone else's.</span></li>
        <li><span class="tick"></span><span><b>Works offline:</b> open the app and enter items without a connection.</span></li>
      </ul>
    </div>
    <div class="note reveal" style="margin-top:clamp(26px,4vw,44px)">
      <span class="dot"></span>
      <span><b>One important note:</b> the possession list the app produces is an organising draft between the two parties, to be reviewed, signed and notarised. Printing it alone does not make it an official document; if you need an official one, consult an Egyptian lawyer.</span>
    </div>
  </div>
</section>

<section class="psec" id="faq">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">05 — Questions</p>
      <h2>Before you start</h2>
    </div>
    <div class="faq reveal">
      <details><summary>Do I have to download it from an app store?</summary><div class="a">No. Lina is a web app that installs to the home screen from the browser and opens like any app. No store, no subscription.</div></details>
      <details><summary>Where is my data kept?</summary><div class="a">With an account, your list is kept on the server under your account and each account is isolated from the others. Without an account, your data stays on your device.</div></details>
      <details><summary>Is the possession list an official document?</summary><div class="a">No. It is an organising draft between the two parties, to be reviewed, signed and notarised. Printing it alone does not make it official.</div></details>
      <details><summary>Can I share the list with my partner?</summary><div class="a">Yes, from "Add a partner": enter their name and number, they receive a code, and once they enter it the two accounts link and the list syncs, with every change logged.</div></details>
    </div>
  </div>
</section>

<section class="psec psec--tight">
  <div class="wrap">
    <div class="pattr reveal">
      <div class="pattr-copy">
        <p class="pnum">A product of the company</p>
        <h2>Lina is a product of BSVI Technology</h2>
        <p>BSVI Technology builds decision systems for organisations and everyday software for people. Lina is its product for people, and this section stands on its own: its own page, its own language, its own identity.</p>
      </div>
      <div class="pattr-links">
        <a href="${A}en/index.html">${arrow}<span>BSVI Technology site<small>The company that builds Lina</small></span></a>
        <a href="${A}en/products/pvm/">${arrow}<span>The PVM section<small>The business-intelligence platform from the same company</small></span></a>
        <a href="${A}en/contact.html">${arrow}<span>Contact us<small>technologybsvi@gmail.com</small></span></a>
      </div>
    </div>
  </div>
</section>

<section class="pcta">
  <div class="wrap pcta-in reveal">
    <h2>Start your list from your phone</h2>
    <p>Open Lina, install it to the home screen, and start from the ready items or from your own.</p>
    <div class="btn-row">
      <a class="btn btn-solid" href="${APP}" target="_blank" rel="noopener">Open the app ${arrow}</a>
      <a class="btn btn-line" href="${A}en/contact.html">Send us your notes ${arrow}</a>
    </div>
  </div>
</section>
`;

export default function () {
  return productPage({
    key: "lina",
    lang: "en",
    navKey: "product",
    nav: NAV,
    cta: { href: APP, label: "Open the app", external: false },
    title: "Lina — the wedding preparation list | BSVI Technology",
    desc: "Lina is a free app for wedding preparation: items, budget, gold and warranties in one list, a possession-list PDF, and it works offline on a phone.",
    body,
    jsonld: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Lina","url":"https://bsvi-technology.github.io/en/products/lina/","sameAs":"https://bsvi-technology.github.io/lina/","applicationCategory":"LifestyleApplication","operatingSystem":"Web","inLanguage":["ar","en"],"description":"The wedding preparation list for you and your partner: budget, purchases, possession list and warranties in one place.","publisher":{"@type":"Organization","name":"BSVI Technology","url":"https://bsvi-technology.github.io/"}}</script>`,
  });
}
