import { arrow, frame } from "../../gen/shell.mjs";
import { productPage } from "../../gen/product.mjs";

const DEMO = "https://bassem-moustafa-eg.github.io/bsvi-demo/";
const A = "../../../";

const NAV = [
  ["#product", "Product", "product"],
  ["#features", "Features", "features"],
  ["#screens", "Screens", "screens"],
  ["#how", "How it works", "how"],
  ["#access", "Access", "access"],
];

const body = `
<section class="phero2">
  <div class="wrap">
    <div class="phero2-in">
      <div class="phero2-copy reveal">
        <p class="pkicker"><span class="dot"></span>Business intelligence · for multi-branch organisations</p>
        <h1>Every branch in one register, and no figure reaches a decision before it is <em>approved</em>.</h1>
        <p class="lede">PVM collects branch entries, routes them through review and two-level approval, and turns them into indicators and reports you can decide on: which branch is best, where losses repeat, and what needs attention next week.</p>
        <div class="btn-row">
          <a class="btn btn-solid" href="${DEMO}" target="_blank" rel="noopener">Open the demo ${arrow}</a>
          <a class="btn btn-line" href="${A}request.html">Request a demo for your organisation ${arrow}</a>
        </div>
        <div class="phero2-meta">
          <span>Two-level review and approval</span>
          <span>Arabic A4 reports</span>
          <span>Arabic and English interface</span>
        </div>
      </div>
      <div class="phero2-fig reveal">
        ${frame({
          src: `${A}assets/img/pvm-overview.png`,
          alt: "PVM organisation dashboard",
          url: "bsvi-demo · organisation dashboard", eager: true,
          caption: `<b>Demo</b><span>Al-Waha Trading — 18 branches, fictional data.</span>`,
        })}
      </div>
    </div>
    <dl class="spec-strip reveal">
      <div><dt>Levels</dt><dd>Entry, then review, then approval</dd></div>
      <div><dt>Indicators</dt><dd>One definition per indicator, across the organisation</dd></div>
      <div><dt>Output</dt><dd>Arabic A4 reports and a brief ready for the meeting</dd></div>
      <div><dt>Access</dt><dd>Users with permissions, and a read-only investor link</dd></div>
    </dl>
  </div>
</section>

<section class="psec" id="product">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">01 — The problem</p>
      <h2>A figure reaches the decision before it is confirmed</h2>
      <p class="lede">In a multi-branch organisation the problem is rarely a shortage of data. It is that each department works from its own definition of the same indicator, and decisions are taken on figures that are still changing.</p>
    </div>
    <ol class="plist reveal">
      <li><span class="n">01</span><div><h3>Figures scattered</h3><p>Each branch sends its own file and head office adds them up by hand. Any later correction is lost, and nobody can say where the final figure came from.</p></div></li>
      <li><span class="n">02</span><div><h3>Different definitions</h3><p>"Net profit" or "collection rate" is calculated two different ways, and the meeting spends its hour arguing about the definition instead of deciding.</p></div></li>
      <li><span class="n">03</span><div><h3>Decisions on unapproved figures</h3><p>A branch figure reaches the manager before it is reviewed, the decision rests on numbers still open to change, and no one can trace who approved what.</p></div></li>
    </ol>
  </div>
</section>

<section class="psec psec--tight" id="features">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">02 — What PVM does</p>
      <h2>Eight things, from branch entry to report</h2>
      <p class="lede">Every step is logged, and every figure resolves to its source.</p>
    </div>
    <div class="pcards reveal">
      <article class="pcard"><p class="pk">Register</p><h3>One indicator register</h3><p>Each indicator has one definition and one calculation source across the organisation, so any figure on any screen resolves to the same definition.</p></article>
      <article class="pcard"><p class="pk">Approval</p><h3>Review and approval</h3><p>Entry, then review, then two-level approval. The system blocks anyone from approving their own entry and keeps a log of every step.</p></article>
      <article class="pcard"><p class="pk">Comparison</p><h3>Branch health</h3><p>Ranks branches on a fair comparison between branches of different size, instead of the largest branch always looking best.</p></article>
      <article class="pcard"><p class="pk">Alerting</p><h3>Early warning</h3><p>Alerts on any indicator outside its limit, before it becomes next month's loss, with the cause of the deviation.</p></article>
      <article class="pcard"><p class="pk">Follow-up</p><h3>Action plans</h3><p>Every deviation gets a plan, an owner, a closing date and follow-up until it closes. The plan is tied to the figure that raised it.</p></article>
      <article class="pcard"><p class="pk">Reports</p><h3>PDF reports</h3><p>Arabic A4 reports, ready to print or take into a meeting. If a field is missing the report says so instead of guessing a number.</p></article>
      <article class="pcard"><p class="pk">Access</p><h3>Investor links</h3><p>A read-only link that opens on chosen figures, with no editing rights, expiring when you decide.</p></article>
      <article class="pcard"><p class="pk">Language</p><h3>Arabic and English</h3><p>The whole interface works right to left, with an English version carrying the same figures and the same definitions.</p></article>
    </div>
  </div>
</section>

<section class="psec psec--wash" id="screens">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">03 — On screen</p>
      <h2>What it looks like</h2>
      <p class="lede">Screenshots from the demo account below, on the Al-Waha Trading demo organisation: 18 branches, all data fictional.</p>
    </div>
    <div class="pshots">
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/pvm-overview.png`, alt: "Organisation dashboard: branch health, top five issues, composite indicator", url: "bsvi-demo · dashboard", caption: `<b>Dashboard</b><span>Branch health, the five issues that need a decision, and the organisation's composite indicator on one screen.</span>` })}</div>
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/pvm-branch-health.png`, alt: "Branch health: comparison between branches of different size", url: "bsvi-demo · branch health", caption: `<b>Branch health</b><span>A fair comparison between branches of different size: health score, collection rate, and 30+ day delinquency.</span>` })}</div>
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/pvm-early-warning.png`, alt: "Early warning: alerts by governorate", url: "bsvi-demo · early warning", caption: `<b>Early warning</b><span>Alerts by governorate, each with its cause and the suggested next step.</span>` })}</div>
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/pvm-manager-brief.png`, alt: "Manager brief: a summary ready for the meeting", url: "bsvi-demo · manager brief", caption: `<b>Manager brief</b><span>A summary ready for the meeting, every figure with its calculation and its owner.</span>` })}</div>
      <div class="shot wide reveal">${frame({ eager: true, src: `${A}assets/img/pvm-close.png`, alt: "Monthly close: revenue, adjustments, change log and closing difference", url: "bsvi-demo · monthly close", caption: `<b>Monthly close</b><span>Revenue, adjustments, change log and closing difference, on one screen closed by date.</span>` })}</div>
    </div>
  </div>
</section>

<section class="psec" id="how">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">04 — How it works</p>
      <h2>Three steps, no hidden ones</h2>
    </div>
    <div class="psteps reveal">
      <div class="pstep"><h3>The branch enters</h3><p>The branch officer enters figures on one screen. Incomplete entries are rejected, and the system names the missing field.</p></div>
      <div class="pstep"><h3>Review and approval</h3><p>The reviewer checks, then the higher level approves. Any change after approval opens a new cycle, and the log is kept.</p></div>
      <div class="pstep"><h3>Decision and report</h3><p>Only approved figures reach indicators and reports, and every decision can be traced back to its figure and approval record.</p></div>
    </div>
    <div class="grid g2 reveal" style="gap:clamp(24px,4vw,60px);align-items:start;margin-top:clamp(36px,5vw,64px)">
      <div>
        <h3>Who it is for</h3>
        <p class="lede" style="margin-top:12px">The product is built on sector templates, each with its own indicators ready, then tuned to your organisation.</p>
        <div class="pill-row" style="margin-top:20px">
          <span class="pill">Microfinance</span>
          <span class="pill">Restaurants and retail chains</span>
          <span class="pill">Hotels and clubs</span>
          <span class="pill">Factories</span>
          <span class="pill">Transport and shipping</span>
        </div>
      </div>
      <ul class="checks">
        <li><span class="tick"></span><span><b>Microfinance:</b> portfolio, collection, delinquency, branch profitability.</span></li>
        <li><span class="tick"></span><span><b>Restaurants and retail:</b> branch sales, margin, operating cost.</span></li>
        <li><span class="tick"></span><span><b>Hotels and clubs:</b> occupancy, revenue per unit, cost of service.</span></li>
        <li><span class="tick"></span><span><b>Factories, transport and shipping:</b> capacity, unit cost, on-time delivery.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="psec psec--tight psec--wash" id="access">
  <div class="wrap">
    <div class="pdemo reveal">
      <div>
        <p class="pnum">05 — Access</p>
        <h2 style="margin-top:12px">Open the demo in four steps</h2>
        <p class="lede" style="margin-top:14px">The environment is a fictional demo organisation called Al-Waha Trading, with 18 branches across 9 governorates. Every figure in it is fictional.</p>
        <div class="creds">
          <div class="cred"><span class="k">Email</span><span class="v">demo@pvm.demo</span><button class="copy" type="button" data-copy="demo@pvm.demo" data-copied="Copied">Copy</button></div>
          <div class="cred"><span class="k">Password</span><span class="v">PvmDemo2026</span><button class="copy" type="button" data-copy="PvmDemo2026" data-copied="Copied">Copy</button></div>
        </div>
        <div class="btn-row" style="margin-top:22px">
          <a class="btn btn-solid" href="${DEMO}" target="_blank" rel="noopener">Open the demo ${arrow}</a>
        </div>
        <p class="form-note">The account is read-only. It edits nothing and saves nothing.</p>
      </div>
      <ol class="plist">
        <li><span class="n">01</span><div><h3>Open the link</h3><p>In a current browser: Chrome, Edge or Safari, on a computer or a phone.</p></div></li>
        <li><span class="n">02</span><div><h3>Pick the language</h3><p>Arabic or English at the top of the screen; the direction follows.</p></div></li>
        <li><span class="n">03</span><div><h3>Sign in with the demo account</h3><p>The account reads only. Editing rights come from the organisation admin, and there is no self sign-up.</p></div></li>
        <li><span class="n">04</span><div><h3>Start on the overview</h3><p>Then branch health and early warning. All navigation is in the sidebar.</p></div></li>
      </ol>
    </div>
  </div>
</section>

<section class="psec">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">06 — Questions</p>
      <h2>Before you ask</h2>
    </div>
    <div class="faq reveal">
      <details><summary>Is the data in the demo real?</summary><div class="a">No. Every figure is fictional, for a fictional organisation called Al-Waha Trading, to show the screens and the method, not to analyse real data.</div></details>
      <details><summary>Can I create an account myself?</summary><div class="a">No, there is no self sign-up. The full version is set up on your organisation's data, access is granted by the organisation admin, and one organisation never sees another's data.</div></details>
      <details><summary>Does it work on a phone?</summary><div class="a">Yes. It is a web application that opens in the browser on a computer or a phone, the interface is fully right-to-left, and an English version carries the same figures.</div></details>
      <details><summary>How are the reports produced?</summary><div class="a">Arabic A4 PDF reports, ready to print or take into a meeting. If a field is missing, the report says it is missing instead of guessing a number.</div></details>
    </div>
  </div>
</section>

<section class="psec psec--tight">
  <div class="wrap">
    <div class="pattr reveal">
      <div class="pattr-copy">
        <p class="pnum">A product of the company</p>
        <h2>PVM is a product of BSVI Technology</h2>
        <p>BSVI Technology builds decision systems for organisations and everyday software for people. PVM is its product for multi-branch organisations, and this section stands on its own: its own page, its own language, its own identity.</p>
      </div>
      <div class="pattr-links">
        <a href="${A}en/index.html">${arrow}<span>BSVI Technology site<small>The company that builds PVM</small></span></a>
        <a href="${A}en/products/lina/">${arrow}<span>The Lina section<small>The wedding-preparation app from the same company</small></span></a>
        <a href="${A}en/contact.html">${arrow}<span>Contact us<small>technologybsvi@gmail.com</small></span></a>
      </div>
    </div>
  </div>
</section>

<section class="pcta">
  <div class="wrap pcta-in reveal">
    <h2>See PVM on sample data</h2>
    <p>Open the demo and walk a full cycle, or request a demo for your organisation and we will set it up on your data.</p>
    <div class="btn-row">
      <a class="btn btn-solid" href="${DEMO}" target="_blank" rel="noopener">Open the demo ${arrow}</a>
      <a class="btn btn-line" href="${A}request.html">Request a demo for your organisation ${arrow}</a>
    </div>
  </div>
</section>
`;

export default function () {
  return productPage({
    key: "pvm",
    lang: "en",
    navKey: "product",
    nav: NAV,
    cta: { href: DEMO, label: "Demo", external: true },
    title: "PVM — multi-branch business intelligence | BSVI Technology",
    desc: "Business intelligence for multi-branch organisations: one definition per indicator, two-level review and approval, branch health, early warning and Arabic PDF reports.",
    body,
    jsonld: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"PVM","url":"https://bsvi-technology.github.io/en/products/pvm/","sameAs":"https://bassem-moustafa-eg.github.io/bsvi-demo/","applicationCategory":"BusinessApplication","operatingSystem":"Web","inLanguage":["ar","en"],"description":"Business intelligence for multi-branch organisations: one definition per indicator, review and approval, branch health and early warning.","publisher":{"@type":"Organization","name":"BSVI Technology","url":"https://bsvi-technology.github.io/"}}</script>`,
  });
}
