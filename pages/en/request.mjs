import { page, arrow } from "../../gen/shell.mjs";

const body = `
<section class="phero phero--pvm">
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span><span>Request a demo</span></nav>
    <h1>Request a demo for your organisation</h1>
    <p class="lede">Write your details and your message; it reaches us at technologybsvi@gmail.com. We reply to the address you give, then arrange a time to show the platform on your organisation's data.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="contact-grid">
      <form class="form-card reveal" id="contactForm" data-lang="en" data-kind="demo" novalidate>
        <div class="field">
          <label for="name">Name</label>
          <input id="name" name="name" type="text" autocomplete="name" maxlength="80" placeholder="Your name" required>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="contact">Contact (email or phone)</label>
            <input id="contact" name="contact" type="text" maxlength="120" placeholder="name@example.com" required>
          </div>
          <div class="field">
            <label for="companyName">Company name</label>
            <input id="companyName" name="companyName" type="text" autocomplete="organization" maxlength="120" placeholder="Organisation name" required>
          </div>
        </div>
        <div class="field">
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="6" maxlength="2000" placeholder="Number of branches, sector, and what you need to see in the demo…" required></textarea>
        </div>
        <div class="hp" aria-hidden="true"><label>hp<input name="hp" type="text" tabindex="-1" autocomplete="off"></label></div>
                <div class="consent">
          <input id="consent" name="consent" type="checkbox" required>
          <label for="consent">I agree to my details being processed as described in the <a href="privacy.html">privacy policy</a>, to answer this request only.</label>
        </div>
<button class="btn btn-solid" id="sendBtn" type="submit">Send request ${arrow}</button>
        <p class="form-note">We use these details only to reply to you. No marketing email. Details in the <a href="privacy.html">privacy policy</a>.</p>
        <div class="form-state success" id="okBox" hidden role="status"><b>✓</b><span>Your request arrived. We will reply to the address you gave us.</span></div>
        <div class="form-state error" id="errBox" hidden role="alert"><b>!</b><span>We could not send your request right now. Try again, or email us directly at technologybsvi@gmail.com.</span></div>
      </form>
      <aside class="aside-card reveal">
        <h2>How the request moves</h2>
        <ul class="aside-list">
          <li><span class="n">01</span><span>We read the request and reply to the address you gave.</span></li>
          <li><span class="n">02</span><span>We agree a time that suits you, online or at your offices.</span></li>
          <li><span class="n">03</span><span>We set up a demo environment for your sector and run a full cycle: entry, review, approval, report.</span></li>
        </ul>
        <hr class="hair" style="margin-block:6px">
        <p style="font-size:.9rem">In a hurry? Open the demo environment now and see the product on sample data.</p>
        <a class="btn btn-line btn-sm" href="https://bassem-moustafa-eg.github.io/bsvi-demo/" target="_blank" rel="noopener">Open the demo ${arrow}</a>
        <a class="mail-link" href="mailto:technologybsvi@gmail.com">technologybsvi@gmail.com</a>
      </aside>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "en",
    file: "request.html",
    navKey: "contact",
    title: "Request a demo for your organisation | BSVI Technology",
    desc: "Request a PVM demo for your organisation: send your details, branch count and sector, and we reply from technologybsvi@gmail.com.",
    body,
    form: true,
  });
}
