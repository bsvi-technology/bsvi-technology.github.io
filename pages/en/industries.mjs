import { page, arrow } from "../../gen/shell.mjs";

const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span><span>Industries</span></nav>
    <h1>One sector we actually work in.</h1>
    <p class="lede">PVM is built for organisations with many branches and a governed set of numbers. The one sector where we have finished metric definitions and real operating experience is microfinance and non-bank financial institutions. Every other sector we list as under research, with no client and no deployed product behind it.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">01 — Supported sector</p>
      <h2>Microfinance and non-bank financial institutions</h2>
      <p class="lede" style="margin-top:14px">Microfinance companies and multi-branch consumer finance companies are what PVM was built around: portfolio, collections, branch productivity and internal control, with one definition of every metric across the institution.</p>
    </div>
    <div class="grid g2">
      <article class="card reveal">
        <h3>Portfolio and collections</h3>
        <p>Gross portfolio, arrears, PAR by ageing bucket, collection rate and write-offs, each with a written definition and a known source instead of a number each branch calculates its own way.</p>
      </article>
      <article class="card reveal">
        <h3>Branches and productivity</h3>
        <p>Branch portfolio, active clients, clients per loan officer, and branches compared on one basis rather than each branch manager sending figures in their own format.</p>
      </article>
      <article class="card reveal">
        <h3>Control and approval</h3>
        <p>Entry, review and approval by different levels, with a record of who entered, who reviewed and who approved, and when. A number does not reach a decision maker before it passes those steps.</p>
      </article>
      <article class="card reveal">
        <h3>Reports and meetings</h3>
        <p>Branch and portfolio reports as Arabic PDFs ready for the meeting, plus early warning on the branch whose numbers are heading the wrong way before the problem grows.</p>
      </article>
    </div>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">02 — Why this sector</p>
      <h2>Three reasons, all of them checkable</h2>
    </div>
    <ol class="nlist reveal">
      <li><span class="n">01</span><div><h3>The experience comes from operating</h3><p>PVM was built by someone who worked inside Egyptian microfinance institutions: running a branch, internal audit and branch control, and leading sales and collection teams. The metrics were written by people who have seen a branch close its month.</p></div></li>
      <li><span class="n">02</span><div><h3>The metric language is the control language</h3><p>Definitions are written the way finance and control teams speak, not in the language of a translated dashboard. That is what makes a number reviewable and defensible.</p></div></li>
      <li><span class="n">03</span><div><h3>An open demo environment</h3><p>The demo holds 18 branches of fictional data for a display company. You can open it without an account and see the shape and the flow before anyone mentions a price.</p></div></li>
    </ol>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">03 — Under research</p>
      <h2>Sectors we are considering, not claiming</h2>
      <p class="lede" style="margin-top:14px">PVM has templates for more than one kind of organisation, but a template is not evidence of experience. These sectors are under research: no client, no published case, no claim. If your organisation is in one of them, we will say so before the proposal, not after.</p>
    </div>
    <div class="pill-row reveal">
      <span class="pill">Retail chains — under research</span>
      <span class="pill">Restaurant chains — under research</span>
      <span class="pill">Hotels — under research</span>
      <span class="pill">Shipping and transport — under research</span>
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="cta-band reveal">
      <div class="cta-inner">
        <div>
          <p class="eyebrow">04 — Next step</p>
          <h2 style="margin-top:12px">If you are a microfinance institution, start from the numbers.</h2>
          <p class="lede" style="margin-top:14px">Tell us how many branches you run and what you measure today, and we will tell you plainly whether PVM fits or not.</p>
        </div>
        <div class="btn-row">
          <a class="btn btn-solid" href="request.html">Request a demo ${arrow}</a>
          <a class="btn btn-line" href="contact.html">Contact us ${arrow}</a>
        </div>
      </div>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "en",
    file: "industries.html",
    navKey: "industries",
    title: "Industries we work in | BSVI Technology",
    desc: "The one sector with finished metric definitions and operating experience is microfinance and non-bank financial institutions. Other sectors are under research.",
    body,
  });
}
