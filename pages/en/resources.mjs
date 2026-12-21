import { page, arrow } from "../../gen/shell.mjs";

const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span><span>Resources</span></nav>
    <h1>What we know, written down and open.</h1>
    <p class="lede">No books and no webinars here. This is what is actually published: the metric glossary, an open demo environment, the research paper behind the method, and the privacy policy. Every item has a working link, and nothing says "coming soon".</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2">
      <article class="card reveal">
        <p class="eyebrow eyebrow--plain">Glossary</p>
        <h3>Microfinance metrics glossary</h3>
        <p>Twenty-two terms that show up in portfolio, collection and profitability reports, each with a one-sentence definition and its formula. Written for daily calculation, not for display.</p>
        <div class="card-foot"><a class="link-arrow" href="glossary.html">Open the glossary ${arrow}</a></div>
      </article>
      <article class="card reveal">
        <p class="eyebrow eyebrow--plain">Demo</p>
        <h3>The PVM demo environment</h3>
        <p>A display company with 18 branches and fictional data, open without an account. The best way to judge the product is to see it running before any meeting.</p>
        <div class="card-foot"><a class="link-arrow ext" href="https://bassem-moustafa-eg.github.io/bsvi-demo/" target="_blank" rel="noopener">Open the demo ${arrow}</a></div>
      </article>
      <article class="card reveal">
        <p class="eyebrow eyebrow--plain">Research</p>
        <h3>The BSVI framework on Zenodo</h3>
        <p>The paper the method is built on: connecting performance metrics to real profitability and to the decision. A research preprint, not yet peer reviewed, and the page says so.</p>
        <div class="card-foot"><a class="link-arrow ext" href="https://doi.org/10.5281/zenodo.21322774" target="_blank" rel="noopener">Read the paper ${arrow}</a></div>
      </article>
      <article class="card reveal">
        <p class="eyebrow eyebrow--plain">Privacy</p>
        <h3>Privacy and security</h3>
        <p>What the site collects and why, who can see it, and how long it is kept. Beside it, the security page listing the controls in place and the ones we do not have.</p>
        <div class="card-foot"><a class="link-arrow" href="privacy.html">Privacy policy ${arrow}</a> <a class="link-arrow" href="security.html">Security and trust ${arrow}</a></div>
      </article>
    </div>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="grid g2" style="gap:clamp(24px,4vw,60px);align-items:center">
      <div class="reveal">
        <p class="eyebrow">Why we publish the glossary</p>
        <h2 style="margin-top:14px">Because most reporting problems are not calculation problems.</h2>
        <p class="lede" style="margin-top:16px">When two branches calculate PAR two ways, the number that reaches management is right in each branch and wrong in the total. A written definition settles the argument before it starts and makes review possible.</p>
      </div>
      <div class="aside-card reveal">
        <h2>A term that is not here?</h2>
        <p>Send us the term and how you calculate it, and we will add it or tell you how we calculate it.</p>
        <div class="btn-row" style="margin-top:10px">
          <a class="btn btn-solid" href="contact.html">Send the term ${arrow}</a>
        </div>
      </div>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "en",
    file: "resources.html",
    navKey: "resources",
    title: "Resources | BSVI Technology",
    desc: "The microfinance metrics glossary with formulas, the PVM demo environment, the BSVI framework paper and the privacy policy. All published and linked.",
    body,
  });
}
