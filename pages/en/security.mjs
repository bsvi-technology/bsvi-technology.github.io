import { page, arrow } from "../../gen/shell.mjs";

const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span><span>Security and trust</span></nav>
    <h1>We state what is in place, and stay quiet about what is not.</h1>
    <p class="lede">This page is not a list of certificates. It is a list of controls running on this site today, each with how it was checked. What we do not have is named at the end too, so nobody assumes it.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">01 — The site</p>
      <h2>What happens when you open a page</h2>
    </div>
    <ul class="checks reveal">
      <li><b>HTTPS on every page.</b> The site is served from GitHub Pages with a TLS certificate, and no request falls back to HTTP. Checked with a direct request to every page.</li>
      <li><b>No third-party scripts.</b> Every file the site loads comes from its own domain, and the fonts are hosted with it. No analytics, no advertising pixels, no tracking of any kind. Checked page by page.</li>
      <li><b>No cookies.</b> The light or dark preference is stored on your device only and is never sent to a server.</li>
      <li><b>No accounts on the site.</b> No sign-in, no profiles, no private pages, so there is no password to steal here.</li>
    </ul>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">02 — Messages</p>
      <h2>What happens when you send the form</h2>
    </div>
    <ul class="checks reveal">
      <li><b>The data goes straight to a database over HTTPS.</b> The form posts to a hosted Postgres database in the London region (eu-west-2), with no intermediary.</li>
      <li><b>No visitor can read the messages.</b> The key in the page allows inserts only. Any direct read on the table returns 401. Checked with a real read attempt.</li>
      <li><b>Validation runs on the server, not only in the browser.</b> The table carries nine checks on length and shape, plus a bot trap field. Seven malformed messages were sent; all were refused with 400.</li>
      <li><b>Rate limits.</b> At most 3 messages per address in 10 minutes and 15 per minute across the site. Anything above that returns rate_limited. Tested inside a separate transaction.</li>
      <li><b>Consent before sending.</b> No message leaves without the consent box ticked, and the privacy policy is written and linked from the form.</li>
      <li><b>Notifications go out through an email provider (Brevo)</b> to technologybsvi@gmail.com. The data itself stays in the database, not in a mailbox.</li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">03 — Products</p>
      <h2>PVM and Lina</h2>
    </div>
    <ul class="checks reveal">
      <li><b>The PVM demo data is fictional.</b> The organisation in the demo is a display company, and its data is not a real client's.</li>
      <li><b>A guest account does not read tables directly.</b> In the demo environment, direct reads return no rows and data is served through server-side functions.</li>
      <li><b>Lina works offline on the phone.</b> The list and its items open without a connection, and syncing happens when it returns.</li>
      <li><b>Account deletion inside the app.</b> In Lina the account is deleted from Settings behind a typed confirmation, not hidden in a support email.</li>
    </ul>
  </div>
</section>

<section class="section band-soft">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">04 — Plainly</p>
      <h2>What we do not have</h2>
      <p class="lede" style="margin-top:14px">This part matters more than the list above. The company is small, and a claim we cannot back does more damage than its absence.</p>
    </div>
    <ul class="checks reveal">
      <li>No ISO 27001 or SOC 2 certification, and no independent penetration test report.</li>
      <li>No written uptime commitment (SLA) and no security team on call around the clock.</li>
      <li>No signed data processing agreement (DPA) with clients yet; we put one in place when a client needs it.</li>
      <li>No extra field-level encryption of our own beyond what the database provider supplies.</li>
    </ul>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="grid g2" style="gap:clamp(24px,4vw,60px);align-items:center">
      <div class="reveal">
        <p class="eyebrow">05 — Reporting</p>
        <h2 style="margin-top:14px">If you find a security problem</h2>
        <p class="lede" style="margin-top:16px">Email the address below with what you found and how to reproduce it, without opening anyone else's data. We answer security reports and will tell you plainly whether the problem is in our scope or not.</p>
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
    file: "security.html",
    navKey: "security",
    title: "Security and trust | BSVI Technology",
    desc: "The controls actually running on the BSVI Technology site and its data, how each was checked, and a plain list of what we do not have.",
    body,
  });
}
