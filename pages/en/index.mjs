import { page, arrow, frame } from "../../gen/shell.mjs";

const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy reveal">
      <p class="eyebrow">Software company · decision systems</p>
      <h1>Clear numbers,<br><em>decisions</em> you can trace.</h1>
      <p class="lede">We build management and business-intelligence systems for multi-branch organisations, and simple everyday apps for people. One principle runs through every product: a figure has one definition, passes review and approval, and can be traced back to whoever entered it.</p>
      <div class="btn-row">
        <a class="btn btn-solid" href="pvm.html">Explore PVM ${arrow}</a>
        <a class="btn btn-line" href="lina.html">Explore Lina ${arrow}</a>
      </div>
      <div class="hero-meta">
        <span>Two products in use</span>
        <span>Arabic-first, full RTL</span>
        <span>Review and approval before any decision</span>
      </div>
    </div>
    <div class="hero-figure reveal">
      ${frame({
        src: "../assets/img/pvm-overview.png",
        alt: "PVM organisation dashboard: branch health, top issues and composite indicator",
        url: "bsvi-demo · organisation dashboard",
        caption: `<b>PVM</b><span>The organisation dashboard in the demo environment — 18 branches across 9 governorates, all data fictional.</span>`,
      })}
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <dl class="facts reveal">
      <div><dt>Framework</dt><dd>BSVI — published as a preprint on Zenodo</dd></div>
      <div><dt>Products</dt><dd>PVM for multi-branch organisations, Lina for people</dd></div>
      <div><dt>Language</dt><dd>Arabic and English, one interface, one set of figures</dd></div>
    </dl>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">01 — Products</p>
      <h2>Two products, each solving one clear problem</h2>
      <p class="lede">A platform for organisations, an app for the home. Both follow the same method: fixed definitions, open calculation, and a decision anyone can review.</p>
    </div>
    <div class="grid g2">
      <article class="card reveal">
        <span class="card-accent card-accent--pvm"></span>
        <div class="card-top">
          <span class="dual-logo"><img class="logo-main" src="../assets/brand/pvm-logo.svg" alt="PVM — Business Intelligence" width="290" height="40"><img class="logo-ink" src="../assets/brand/pvm-logo-ink.svg" alt="" aria-hidden="true" width="290" height="40"></span>
          <span class="badge">For organisations</span>
        </div>
        <h3>Every branch in one register</h3>
        <p>Business intelligence for organisations running more than one branch: it collects branch entries, routes them through two-level review and approval, and turns them into indicators and reports you can act on.</p>
        <ul class="flist">
          <li>One definition per indicator across the organisation, so any figure on any screen resolves to the same definition.</li>
          <li>Branch health, early warning, and action plans tied to the deviation with an owner and a closing date.</li>
          <li>Arabic A4 PDF reports, read-only investor links, and an Arabic and English interface.</li>
        </ul>
        <div class="card-foot">
          <a class="link-arrow" href="pvm.html">More about PVM ${arrow}</a>
        </div>
      </article>
      <article class="card reveal">
        <span class="card-accent card-accent--lina"></span>
        <div class="card-top">
          <span class="dual-logo"><img class="logo-main" src="../assets/brand/lina-logo.svg" alt="Lina — Wedding List" width="240" height="40"><img class="logo-ink" src="../assets/brand/lina-logo-ink.svg" alt="" aria-hidden="true" width="240" height="40"></span>
          <span class="badge">For people · free</span>
        </div>
        <h3>The wedding list, on your phone</h3>
        <p>Items, budget, gold and warranties in one list, and a formal contents list generated from your own data. Installs to the home screen and works offline.</p>
        <ul class="flist">
          <li>Ready-made items for each section, a budget that updates with every item, and an owner for each one.</li>
          <li>Gold by weight and karat, warranties with photos and alerts before they expire.</li>
          <li>A contents-list PDF, partner linking by code, and a merchant directory by governorate.</li>
        </ul>
        <div class="card-foot">
          <a class="link-arrow" href="lina.html">More about Lina ${arrow}</a>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">02 — How we work</p>
      <h2>Four rules, on every screen and every figure</h2>
    </div>
    <ol class="nlist reveal">
      <li><span class="n">01</span><div><h3>Start from the decision</h3><p>Before the screen, we name the question that needs an answer: who decides, which figure they decide on, and what changes if that figure is wrong.</p></div></li>
      <li><span class="n">02</span><div><h3>Approved figures only</h3><p>No figure reaches a report before it passes review and approval. The log keeps who entered it, who reviewed it, who approved it, and when.</p></div></li>
      <li><span class="n">03</span><div><h3>Arabic is not a translation</h3><p>The interface is written in Arabic, right to left, from the start. Figures and definitions are unified, and English is available with the same numbers.</p></div></li>
      <li><span class="n">04</span><div><h3>Nothing to install</h3><p>It opens in the browser and installs to the home screen. No long training, no special hardware.</p></div></li>
    </ol>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">03 — Inside the products</p>
      <h2>Real screens, not mock-ups</h2>
      <p class="lede">Screenshots from the same environment you can open yourself: a demo organisation called Al-Waha Trading with 18 branches, and Lina on a phone.</p>
    </div>
    <div class="shots">
      <div class="shot reveal">
        ${frame({
          src: "../assets/img/pvm-early-warning.png",
          alt: "PVM early warning screen: alerts by governorate with cause and suggested step",
          url: "bsvi-demo · early warning",
          caption: `<b>PVM</b><span>Early warning: each alert carries its cause and the suggested next step, before the deviation becomes a loss.</span>`,
        })}
      </div>
      <div class="shot reveal">
        ${frame({
          src: "../assets/img/lina-app-home.png",
          alt: "Lina home screen: budget, list total and items by section",
          url: "lina-qaema · home",
          w: 1600, h: 813,
          caption: `<b>Lina</b><span>The app home screen: budget, what is left of it, and items by section.</span>`,
        })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="align-items:start;gap:clamp(24px,4vw,56px)">
      <div class="reveal">
        <p class="eyebrow">04 — The company</p>
        <h2 style="margin-top:16px">An independent company building tools people actually use</h2>
        <p class="lede" style="margin-top:18px">BSVI Technology builds management and business-intelligence systems and everyday apps. The method comes from the BSVI framework, published as a preprint that connects performance indicators, real profitability and the decision itself. PVM is that framework applied to multi-branch organisations; Lina applies it to a small decision repeated in every home.</p>
        <div class="btn-row" style="margin-top:26px">
          <a class="btn btn-line" href="about.html">About the company and the method ${arrow}</a>
        </div>
      </div>
      <ul class="checks reveal">
        <li><span class="tick"></span><span>The BSVI framework is published on Zenodo as a preprint and has not been peer reviewed.</span></li>
        <li><span class="tick"></span><span>PVM ships with a full demo environment: 18 branches across 9 governorates.</span></li>
        <li><span class="tick"></span><span>Lina is free, has no ads, and works offline.</span></li>
        <li><span class="tick"></span><span>Support comes from the people who build the product, on the same address.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="cta-band">
  <div class="wrap cta-inner reveal">
    <p class="eyebrow eyebrow--plain">See it yourself</p>
    <h2>Want to see it on your own numbers?</h2>
    <p>Open the PVM demo and run a full cycle: entry, review, approval, report. Or try Lina on your phone in a minute.</p>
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
    desc: "BSVI Technology builds management and business-intelligence systems: PVM for multi-branch intelligence, and Lina for wedding preparation. Arabic-first, with governed data.",
    jsonld: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"BSVI Technology","url":"https://bsvi-technology.surge.sh/en/","logo":"https://bsvi-technology.surge.sh/assets/brand/bsvi-logo.svg","email":"technologybsvi@gmail.com","description":"Management systems and business intelligence: PVM for multi-branch intelligence, Lina for wedding preparation.","sameAs":["https://doi.org/10.5281/zenodo.21322774"]}</script>`,
    body,
  });
}
