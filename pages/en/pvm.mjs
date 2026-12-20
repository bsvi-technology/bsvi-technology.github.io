import { page, arrow, frame } from "../../gen/shell.mjs";

const DEMO = "https://bassem-moustafa-eg.github.io/bsvi-demo/";

const body = `
<section class="phero phero--pvm">
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span><span>PVM</span></nav>
    <div class="phero-grid">
      <div class="reveal">
        <div class="phero-lockup"><span class="dual-logo"><img class="logo-main" src="../assets/brand/pvm-logo.svg" alt="PVM — Business Intelligence" width="290" height="40"><img class="logo-ink" src="../assets/brand/pvm-logo-ink.svg" alt="" aria-hidden="true" width="290" height="40"></span></div>
        <h1>Every branch in one register, and no figure reaches a decision before it is approved.</h1>
        <p class="lede">PVM is a business-intelligence platform for organisations running more than one branch. It collects branch data, routes it through review and approval, and turns it into indicators and reports you can decide on: which branch is best, where losses repeat, and what needs attention next week.</p>
        <div class="btn-row phero-actions">
          <a class="btn btn-solid" href="${DEMO}" target="_blank" rel="noopener">Open the demo ${arrow}</a>
          <a class="btn btn-line" href="request.html">Request a demo for your organisation ${arrow}</a>
        </div>
      </div>
      <div class="reveal">
        ${frame({
          src: "../assets/img/pvm-overview.png",
          alt: "PVM organisation dashboard",
          url: "bsvi-demo · organisation dashboard",
          caption: `<b>Demo</b><span>Al-Waha Trading — 18 branches, fictional data.</span>`,
        })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">01 — The problem</p>
      <h2>A figure reaches the decision before it is confirmed</h2>
      <p class="lede">In a multi-branch organisation the problem is rarely a shortage of data. It is that each department works from its own definition of the same indicator, and decisions are taken on figures that are still changing.</p>
    </div>
    <ol class="nlist reveal">
      <li><span class="n">01</span><div><h3>Figures scattered</h3><p>Each branch sends its own file and head office adds them up by hand. Any later correction is lost, and nobody can say where the final figure came from.</p></div></li>
      <li><span class="n">02</span><div><h3>Different definitions</h3><p>"Net profit" or "collection rate" is calculated two different ways, and the meeting spends its hour arguing about the definition instead of deciding.</p></div></li>
      <li><span class="n">03</span><div><h3>Decisions on unapproved figures</h3><p>A branch figure reaches the manager before it is reviewed, the decision rests on numbers still open to change, and no one can trace who approved what.</p></div></li>
    </ol>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">02 — What PVM does</p>
      <h2>Eight things, from branch entry to report</h2>
      <p class="lede">Every step is logged, and every figure resolves to its source.</p>
    </div>
    <ol class="nlist reveal">
      <li><span class="n">01</span><div><h3>One indicator register</h3><p>Each indicator has one definition and one calculation source across the organisation, so any figure on any screen resolves to the same definition.</p></div></li>
      <li><span class="n">02</span><div><h3>Review and approval</h3><p>Entry, then review, then two-level approval. The system blocks anyone from approving their own entry and keeps a log of every step.</p></div></li>
      <li><span class="n">03</span><div><h3>Branch health</h3><p>Ranks branches on a fair comparison between branches of different size, instead of the largest branch always looking best.</p></div></li>
      <li><span class="n">04</span><div><h3>Early warning</h3><p>Alerts on any indicator outside its limit, before it becomes next month's loss, with the cause of the deviation.</p></div></li>
      <li><span class="n">05</span><div><h3>Action plans</h3><p>Every deviation gets a plan, an owner, a closing date and follow-up until it closes. The plan is tied to the figure that raised it.</p></div></li>
      <li><span class="n">06</span><div><h3>PDF reports</h3><p>Arabic A4 reports, ready to print or take into a meeting. If a field is missing the report says so instead of guessing a number.</p></div></li>
      <li><span class="n">07</span><div><h3>Investor links</h3><p>A read-only link that opens on chosen figures, with no editing rights, expiring when you decide.</p></div></li>
      <li><span class="n">08</span><div><h3>Arabic and English</h3><p>The whole interface works right to left, with an English version carrying the same figures and the same definitions.</p></div></li>
    </ol>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="grid g2" style="gap:clamp(24px,4vw,60px);align-items:start">
      <div class="reveal">
        <p class="eyebrow">03 — Who it is for</p>
        <h2 style="margin-top:14px">Any organisation running branches or departments</h2>
        <p class="lede" style="margin-top:16px">The product is built on sector templates, each with its own indicators ready, then tuned to your organisation.</p>
        <div class="pill-row" style="margin-top:22px">
          <span class="pill">Microfinance</span>
          <span class="pill">Restaurants and retail chains</span>
          <span class="pill">Hotels and clubs</span>
          <span class="pill">Factories</span>
          <span class="pill">Transport and shipping</span>
        </div>
      </div>
      <ul class="checks reveal">
        <li><span class="tick"></span><span><b>Microfinance:</b> portfolio, collection, delinquency, branch profitability.</span></li>
        <li><span class="tick"></span><span><b>Restaurants and retail:</b> branch sales, margin, operating cost.</span></li>
        <li><span class="tick"></span><span><b>Hotels and clubs:</b> occupancy, revenue per unit, cost of service.</span></li>
        <li><span class="tick"></span><span><b>Factories, transport and shipping:</b> capacity, unit cost, on-time delivery.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">04 — How it works</p>
      <h2>Three steps, no hidden ones</h2>
    </div>
    <div class="steps reveal">
      <div class="step"><h3>The branch enters</h3><p>The branch officer enters figures on one screen. Incomplete entries are rejected, and the system names the missing field.</p></div>
      <div class="step"><h3>Review and approval</h3><p>The reviewer checks, then the higher level approves. Any change after approval opens a new cycle, and the log is kept.</p></div>
      <div class="step"><h3>Decision and report</h3><p>Only approved figures reach indicators and reports, and every decision can be traced back to its figure and approval record.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">05 — On screen</p>
      <h2>What it looks like</h2>
      <p class="lede">Screenshots from the demo account below, on the Al-Waha Trading demo organisation: 18 branches, all data fictional.</p>
    </div>
    <div class="shots">
      <div class="shot reveal">${frame({ src: "../assets/img/pvm-overview.png", alt: "Organisation dashboard: branch health, top five issues, composite indicator", url: "bsvi-demo · dashboard", caption: `<b>Dashboard</b><span>Branch health, the five issues that need a decision, and the organisation's composite indicator on one screen.</span>` })}</div>
      <div class="shot reveal">${frame({ src: "../assets/img/pvm-branch-health.png", alt: "Branch health: comparison between branches of different size", url: "bsvi-demo · branch health", caption: `<b>Branch health</b><span>A fair comparison between branches of different size: health score, collection rate, and 30+ day delinquency.</span>` })}</div>
      <div class="shot reveal">${frame({ src: "../assets/img/pvm-early-warning.png", alt: "Early warning: alerts by governorate", url: "bsvi-demo · early warning", caption: `<b>Early warning</b><span>Alerts by governorate, each with its cause and the suggested next step.</span>` })}</div>
      <div class="shot reveal">${frame({ src: "../assets/img/pvm-manager-brief.png", alt: "Manager brief: a summary ready for the meeting", url: "bsvi-demo · manager brief", caption: `<b>Manager brief</b><span>A summary ready for the meeting, every figure with its calculation and its owner.</span>` })}</div>
      <div class="shot wide reveal">${frame({ src: "../assets/img/pvm-close.png", alt: "Monthly close: revenue, adjustments, change log and closing difference", url: "bsvi-demo · monthly close", caption: `<b>Monthly close</b><span>Revenue, adjustments, change log and closing difference, on one screen closed by date.</span>` })}</div>
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="demo reveal">
      <div>
        <p class="eyebrow">06 — Access</p>
        <h2 style="margin-top:14px">Open the demo in four steps</h2>
        <p class="lede" style="margin-top:14px">The demo is a fictional organisation called Al-Waha Trading — demo environment, with 18 branches across 9 governorates. All data is fictional.</p>
        <div class="creds">
          <div class="cred"><span class="k">Email</span><span class="v">demo@pvm.demo</span><button class="copy" type="button" data-copy="demo@pvm.demo" data-copied="Copied">Copy</button></div>
          <div class="cred"><span class="k">Password</span><span class="v">PvmDemo2026</span><button class="copy" type="button" data-copy="PvmDemo2026" data-copied="Copied">Copy</button></div>
        </div>
        <div class="btn-row" style="margin-top:22px">
          <a class="btn btn-solid" href="${DEMO}" target="_blank" rel="noopener">Open the demo ${arrow}</a>
        </div>
        <p class="form-note">The account is read-only: it cannot edit or save anything.</p>
      </div>
      <ol class="nlist">
        <li><span class="n">01</span><div><h3>Open the link</h3><p>In a current browser: Chrome, Edge or Safari, on desktop or phone.</p></div></li>
        <li><span class="n">02</span><div><h3>Pick a language</h3><p>Arabic or English at the top of the screen; direction follows automatically.</p></div></li>
        <li><span class="n">03</span><div><h3>Sign in with the demo account</h3><p>Read-only. Editing rights are granted by the organisation admin, and there is no self sign-up.</p></div></li>
        <li><span class="n">04</span><div><h3>Start from Overview</h3><p>Then Branch health and Early warning. All navigation is in the right-hand menu.</p></div></li>
      </ol>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">07 — Questions</p>
      <h2>Before you ask</h2>
    </div>
    <div class="faq reveal">
      <details><summary>Is the demo data real?</summary><div class="a">No. Every figure belongs to a fictional organisation called Al-Waha Trading — demo environment, to show the screens and the method, not to analyse real data.</div></details>
      <details><summary>Can I sign up on my own?</summary><div class="a">No. There is no self sign-up. The full version is configured on your organisation's data, access is granted by your organisation admin, and no other organisation can see your data.</div></details>
      <details><summary>Does it work on a phone?</summary><div class="a">Yes. It is a web application that opens in the browser on desktop and phone, fully right-to-left in Arabic, with an English version carrying the same figures.</div></details>
      <details><summary>How do reports work?</summary><div class="a">Arabic A4 PDF reports, ready to print or take into a meeting. If a field is missing, the report says it is missing instead of guessing a number.</div></details>
    </div>
  </div>
</section>

<section class="cta-band">
  <div class="wrap cta-inner reveal">
    <h2>See PVM on sample data</h2>
    <p>Open the demo and run a full cycle, or request a demo and we will set it up on your data.</p>
    <div class="btn-row">
      <a class="btn btn-solid" href="${DEMO}" target="_blank" rel="noopener">Open the demo ${arrow}</a>
      <a class="btn btn-line" href="request.html">Request a demo for your organisation ${arrow}</a>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "en",
    file: "pvm.html",
    navKey: "pvm",
    title: "PVM — multi-branch business intelligence | BSVI Technology",
    desc: "PVM is a business-intelligence platform for multi-branch organisations: one definition per indicator, two-level review and approval, branch health, early warning and Arabic PDF reports.",
    body,
    jsonld: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"PVM","url":"https://bassem-moustafa-eg.github.io/bsvi-demo/","applicationCategory":"BusinessApplication","operatingSystem":"Web","inLanguage":["en","ar"],"description":"Business intelligence for multi-branch organisations: one definition per metric, review and approval, branch health and early warning.","publisher":{"@type":"Organization","name":"BSVI Technology","url":"https://bsvi-technology.surge.sh/"}}</script>`,
  });
}
