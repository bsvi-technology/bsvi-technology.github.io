import { page, arrow, frame } from "../../gen/shell.mjs";

const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy reveal">
      <p class="eyebrow">Software company · decision systems</p>
      <h1>Clear numbers,<br><em>traceable</em> decisions.</h1>
      <p class="lede">We build management and business intelligence platforms for organisations with many branches, and simple everyday apps for people. One principle in every product: a number has one definition, passes review and approval, and can be traced back to its owner at any time.</p>
      <div class="btn-row">
        <a class="btn btn-solid" href="products/pvm/">Explore PVM ${arrow}</a>
        <a class="btn btn-line" href="products/lina/">Explore Lina ${arrow}</a>
      </div>
      <div class="hero-meta">
        <span>Two products in the market</span>
        <span>Arabic-first, full RTL</span>
        <span>Review and approval before any decision</span>
      </div>
    </div>
    <div class="hero-stack reveal">
      ${frame({
        src: "../assets/img/pvm-overview.png",
        alt: "The PVM organisation dashboard: branch health, key observations and the composite indicator",
        url: "bsvi-demo · organisation dashboard", eager: true,
        caption: `<b>PVM</b><span>The organisation dashboard in the demo environment: 18 branches, all data fictional.</span>`,
      })}
      <figure class="hero-phone">
        <img src="../assets/img/lina-mobile.png" alt="The Lina app on a phone: budget and list items" width="420" height="860" loading="lazy" decoding="async">
      </figure>
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <dl class="facts reveal">
      <div><dt>Framework</dt><dd>BSVI — published as research on Zenodo</dd></div>
      <div><dt>Products</dt><dd>PVM for multi-branch organisations, Lina for people</dd></div>
      <div><dt>Language</dt><dd>Arabic and English, one interface and one set of numbers</dd></div>
    </dl>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">01 — Products</p>
      <h2>Two products, each with one clear problem</h2>
      <p class="lede">A platform for organisations and an app for the home. Both built on the same method: fixed definitions, open calculation, and a decision anyone can review.</p>
    </div>

    <div class="split reveal">
      <div class="split-copy">
        <p class="eyebrow eyebrow--plain">For organisations · PVM</p>
        <h3>Branch numbers in one record</h3>
        <p>Business intelligence for organisations running more than one branch: it collects branch entries, passes them through two levels of review and approval, and turns them into metrics and reports you can decide on.</p>
        <div class="split-tags">
          <span class="pill">Branch health</span>
          <span class="pill">Early warning</span>
          <span class="pill">Review and approval</span>
          <span class="pill">Arabic PDF reports</span>
        </div>
        <div class="btn-row" style="margin-top:20px">
          <a class="btn btn-solid" href="products/pvm/">Enter the PVM section ${arrow}</a>
          <a class="btn btn-line" href="https://bassem-moustafa-eg.github.io/bsvi-demo/" target="_blank" rel="noopener">Open the demo ${arrow}</a>
        </div>
      </div>
      <div class="split-media">
        ${frame({
          src: "../assets/img/pvm-manager-brief.png",
          alt: "The PVM manager brief: the numbers and variances that matter on one screen",
          url: "bsvi-demo · manager brief", eager: true,
        })}
      </div>
    </div>

    <div class="split split--flip reveal">
      <div class="split-copy">
        <p class="eyebrow eyebrow--plain">For people · Lina</p>
        <h3>The wedding preparation list on your phone</h3>
        <p>Items, budget, gold and warranties in one list, and a marriage-goods sheet generated from your own data. Installs to the home screen and works without a connection.</p>
        <div class="split-tags">
          <span class="pill">Budget updates itself</span>
          <span class="pill">Gold by weight and karat</span>
          <span class="pill">PDF marriage-goods list</span>
          <span class="pill">Free</span>
        </div>
        <div class="btn-row" style="margin-top:20px">
          <a class="btn btn-solid" href="products/lina/">Enter the Lina section ${arrow}</a>
          <a class="btn btn-line" href="https://lina-qaema.surge.sh/" target="_blank" rel="noopener">Open Lina ${arrow}</a>
        </div>
      </div>
      <div class="split-media">
        ${frame({
          src: "../assets/img/lina-app-home.png",
          alt: "The Lina app home screen: budget, list total and items grouped by section",
          url: "lina-qaema · home", eager: true,
        })}
      </div>
    </div>
  </div>
</section>

<section class="section sector-band">
  <div class="wrap sector-inner">
    <div class="reveal">
      <p class="eyebrow">02 — Sector</p>
      <h2 style="margin-top:14px">One sector we actually work in.</h2>
      <p class="lede" style="margin-top:16px">Microfinance and non-bank financial institutions. It is the sector where we have finished metric definitions and operating experience; everything else we list as under research.</p>
      <div class="btn-row" style="margin-top:24px">
        <a class="btn btn-line" href="industries.html">Industries and experience ${arrow}</a>
      </div>
    </div>
    <ul class="sector-list reveal">
      <li><span class="dot"></span><span><b>Portfolio and collections:</b> arrears, PAR and collection rate with one definition across the institution.</span></li>
      <li><span class="dot"></span><span><b>Branches and productivity:</b> branch portfolio and clients compared with other branches on the same basis.</span></li>
      <li><span class="dot"></span><span><b>Control and approval:</b> entry, review and approval with a record of who did what and when.</span></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="trust-head reveal">
      <div>
        <p class="eyebrow">03 — Security</p>
        <h2 style="margin-top:12px">We state what is in place, and stay quiet about what is not.</h2>
      </div>
      <a class="link-arrow" href="security.html">Security and trust ${arrow}</a>
    </div>
    <div class="trust-strip reveal">
      <div class="trust-item"><b>HTTPS on every page</b><span>Not one request falls back to HTTP. No analytics and no third-party scripts.</span></div>
      <div class="trust-item"><b>Your message is not readable by visitors</b><span>The site key allows inserts only; a direct read returns 401.</span></div>
      <div class="trust-item"><b>Validation on the server</b><span>Nine checks on input and a rate limit, not browser validation alone.</span></div>
      <div class="trust-item"><b>Consent before sending</b><span>No message leaves without consent, and the privacy policy is written and linked.</span></div>
    </div>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">04 — How we work</p>
      <h2>Four rules that hold on every screen and every number</h2>
    </div>
    <ol class="nlist reveal">
      <li>
        <span class="n">01</span>
        <div><h3>Start from the decision</h3><p>Before the screen we settle the question: who decides, which number they decide on, and what changes if that number is wrong.</p></div>
      </li>
      <li>
        <span class="n">02</span>
        <div><h3>Approved numbers only</h3><p>A number passes review and approval before it enters a report. The record keeps who entered, who reviewed, who approved, and when.</p></div>
      </li>
      <li>
        <span class="n">03</span>
        <div><h3>Arabic is not a translation</h3><p>The interface is written in Arabic, right to left, from the start; definitions and numbers stay the same, and English appears when needed with the same figures.</p></div>
      </li>
      <li>
        <span class="n">04</span>
        <div><h3>No complexity</h3><p>It opens in a browser, installs to the home screen, and needs no long training and no special hardware.</p></div>
      </li>
    </ol>
  </div>
</section>

<section class="cta-band">
  <div class="wrap cta-inner reveal">
    <p class="eyebrow eyebrow--plain">Try it</p>
    <h2>Want to see the product on your numbers?</h2>
    <p>Open the PVM demo and walk a full cycle: entry, review, approval, report. Or try Lina on your phone in a minute.</p>
    <div class="btn-row">
      <a class="btn btn-solid" href="https://bassem-moustafa-eg.github.io/bsvi-demo/" target="_blank" rel="noopener">Open the demo ${arrow}</a>
      <a class="btn btn-line" href="https://lina-qaema.surge.sh/" target="_blank" rel="noopener">Open Lina ${arrow}</a>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "en",
    file: "index.html",
    navKey: "home",
    title: "BSVI Technology — management systems and business intelligence",
    desc: "BSVI Technology builds management systems and business intelligence: PVM for multi-branch intelligence, Lina for wedding preparation. Arabic-first, with approved numbers.",
    jsonld: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"BSVI Technology","url":"https://bsvi-technology.github.io/en/","logo":"https://bsvi-technology.github.io/assets/brand/bsvi-logo.svg","email":"technologybsvi@gmail.com","description":"Management systems and business intelligence: PVM for multi-branch intelligence, Lina for wedding preparation.","sameAs":["https://doi.org/10.5281/zenodo.21322774"]}</script>`,
    body,
  });
}
