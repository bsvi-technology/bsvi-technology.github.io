import { page, arrow } from "../../gen/shell.mjs";

const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span><span>About</span></nav>
    <h1>We build decision systems, not screens that display numbers.</h1>
    <p class="lede">BSVI Technology is a software company building management and business-intelligence systems and everyday apps. Everything rests on one idea: a figure must have a known source, be understood before it becomes a decision, and be kept afterwards so anyone can review it.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:clamp(26px,4.4vw,64px);align-items:start">
      <div class="reveal">
        <p class="eyebrow">01 — The method</p>
        <h2 style="margin-top:16px">The BSVI framework</h2>
        <p class="lede" style="margin-top:16px">The BSVI framework is what the products are built on. It is published as a preprint on Zenodo, and it connects three things that usually sit apart in an organisation: performance indicators, real profitability, and the decision taken.</p>
        <p class="lede" style="margin-top:14px">Two design decisions come out of it: an indicator needs one definition across the organisation, and no figure reaches the decision-maker before it passes review and approval.</p>
        <div class="btn-row" style="margin-top:26px">
          <a class="btn btn-line" href="https://doi.org/10.5281/zenodo.21322774" target="_blank" rel="noopener">The paper on Zenodo ${arrow}</a>
        </div>
      </div>
      <div class="aside-card reveal">
        <h2>About the paper</h2>
        <dl class="kv">
          <dt>Title</dt><dd>The BSVI Framework</dd>
          <dt>Published</dt><dd>Zenodo — preprint</dd>
          <dt>Peer review</dt><dd>Not yet peer reviewed</dd>
          <dt>DOI</dt><dd style="font-family:var(--mono);font-size:.82rem">10.5281/zenodo.21322774</dd>
        </dl>
        <ul class="flist" style="margin-top:6px">
          <li><b>First application:</b> PVM, business intelligence for multi-branch organisations.</li>
          <li><b>Second application:</b> Lina, a wedding preparation list for people.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">02 — How we work</p>
      <h2>Four rules we hold to</h2>
    </div>
    <ol class="nlist reveal">
      <li><span class="n">01</span><div><h3>Use before features</h3><p>We remove what nobody uses and make the main screen reach its owner in as few steps as possible.</p></div></li>
      <li><span class="n">02</span><div><h3>Arabic is not a translation</h3><p>The interface is written in Arabic first, and figures and definitions are unified across screens.</p></div></li>
      <li><span class="n">03</span><div><h3>Privacy by design</h3><p>Each account's data is isolated, access is granted by whoever owns the permission, and we sell no data and run no ads.</p></div></li>
      <li><span class="n">04</span><div><h3>Every step logged</h3><p>Who entered, who reviewed, who approved, and when. The log is part of the product, not an add-on.</p></div></li>
    </ol>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">03 — Products</p>
      <h2>What we offer today</h2>
    </div>
    <div class="grid g2">
      <article class="card reveal">
        <span class="card-accent card-accent--pvm"></span>
        <div class="card-top"><span class="dual-logo"><img class="logo-main" src="../assets/brand/pvm-logo.svg" alt="PVM — Business Intelligence" width="290" height="40"><img class="logo-ink" src="../assets/brand/pvm-logo-ink.svg" alt="" aria-hidden="true" width="290" height="40"></span></div>
        <h3>Business intelligence for multi-branch organisations</h3>
        <p>Governed indicators, review and approval, branch health, early warning, action plans and Arabic PDF reports. A full demo environment with 18 branches is open to view.</p>
        <div class="card-foot"><a class="link-arrow" href="pvm.html">The PVM page ${arrow}</a></div>
      </article>
      <article class="card reveal">
        <span class="card-accent card-accent--lina"></span>
        <div class="card-top"><span class="dual-logo"><img class="logo-main" src="../assets/brand/lina-logo.svg" alt="Lina — Wedding List" width="240" height="40"><img class="logo-ink" src="../assets/brand/lina-logo-ink.svg" alt="" aria-hidden="true" width="240" height="40"></span></div>
        <h3>A wedding preparation list for people</h3>
        <p>Items, budget, gold, warranties and an owner for each item, plus a contents-list PDF. Free, no ads, and it works offline on a phone.</p>
        <div class="card-foot"><a class="link-arrow" href="lina.html">The Lina page ${arrow}</a></div>
      </article>
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="grid g2" style="gap:clamp(24px,4vw,60px);align-items:center">
      <div class="reveal">
        <p class="eyebrow">04 — Contact</p>
        <h2 style="margin-top:14px">Enquiries and quotes</h2>
        <p class="lede" style="margin-top:16px">For anything about PVM or Lina, or to request a demo for your organisation, write to us. You will hear back from the people who build the product.</p>
      </div>
      <div class="aside-card reveal">
        <h2>Direct email</h2>
        <a class="mail-link" href="mailto:technologybsvi@gmail.com">technologybsvi@gmail.com</a>
        <div class="btn-row" style="margin-top:8px">
          <a class="btn btn-solid" href="contact.html">Send a message ${arrow}</a>
        </div>
      </div>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "en",
    file: "about.html",
    navKey: "about",
    title: "About the company and the method | BSVI Technology",
    desc: "BSVI Technology builds management and business-intelligence systems. The method comes from the BSVI framework, published as a preprint on Zenodo, with four rules across every product.",
    body,
  });
}
