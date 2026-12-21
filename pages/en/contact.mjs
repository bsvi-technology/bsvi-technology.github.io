import { page, arrow } from "../../gen/shell.mjs";

const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span><span>Contact</span></nav>
    <h1>Send us a message</h1>
    <p class="lede">Write your name, your email and your message. It reaches us at technologybsvi@gmail.com, and we use these details only to reply to you.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="contact-grid">
      <form class="form-card reveal" id="contactForm" data-lang="en" data-kind="contact" novalidate>
        <div class="field">
          <label for="name">Name</label>
          <input id="name" name="name" type="text" autocomplete="name" maxlength="80" placeholder="Your name" required>
        </div>
        <div class="field">
          <label for="email">Email</label>
          <input id="email" name="email" type="email" autocomplete="email" maxlength="120" placeholder="name@example.com" required dir="ltr">
        </div>
        <div class="field">
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="6" maxlength="2000" placeholder="Write your message here…" required></textarea>
        </div>
        <div class="hp" aria-hidden="true"><label>hp<input name="hp" type="text" tabindex="-1" autocomplete="off"></label></div>
                <div class="consent">
          <input id="consent" name="consent" type="checkbox" required>
          <label for="consent">I agree to my details being processed as described in the <a href="privacy.html">privacy policy</a>, to answer this request only.</label>
        </div>
<button class="btn btn-solid" id="sendBtn" type="submit">Send message ${arrow}</button>
        <p class="form-note">We use these details only to reply to you. No marketing email. Details in the <a href="privacy.html">privacy policy</a>.</p>
        <div class="form-state success" id="okBox" hidden role="status"><b>✓</b><span>Your message arrived. We will reply to the email you gave us.</span></div>
        <div class="form-state error" id="errBox" hidden role="alert"><b>!</b><span>We could not send your message right now. Try again, or email us directly at technologybsvi@gmail.com.</span></div>
      </form>
      <aside class="aside-card reveal">
        <h2>Or directly</h2>
        <p style="font-size:.93rem">If you would rather not use the form, email us.</p>
        <a class="mail-link" href="mailto:technologybsvi@gmail.com">technologybsvi@gmail.com</a>
        <hr class="hair" style="margin-block:6px">
        <h2 style="font-size:.95rem">What is it about?</h2>
        <ul class="aside-list">
          <li><span class="n">01</span><span>A question about PVM, or a demo for your organisation.</span></li>
          <li><span class="n">02</span><span>A note or a problem in the Lina app.</span></li>
          <li><span class="n">03</span><span>Anything else about the company or its products.</span></li>
        </ul>
      </aside>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "en",
    file: "contact.html",
    navKey: "contact",
    title: "Contact us | BSVI Technology",
    desc: "Send a message to the BSVI Technology team. It arrives at technologybsvi@gmail.com and we reply to the same address.",
    body,
    form: true,
  });
}
