import { page } from "../../gen/shell.mjs";

const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span><span>Privacy</span></nav>
    <h1>Privacy policy</h1>
    <p class="lede">This page states exactly what the site collects, why, where it is stored and who can see it. No general promises, no analytics, no advertising.</p>
    <p class="mono" style="color:var(--dim);font-size:.8rem;margin-top:10px">Last updated: 21 December 2026</p>
  </div>
</section>

<section class="section">
  <div class="wrap" style="max-width:820px">
    <div class="prose">
      <h2>Who is responsible</h2>
      <p>BSVI Technology is responsible for the data that arrives from this site. For anything about your data: <a href="mailto:technologybsvi@gmail.com">technologybsvi@gmail.com</a>.</p>

      <h2>What we collect</h2>
      <p>From the site's forms (contact, and the demo request for organisations):</p>
      <ul>
        <li>The name you type.</li>
        <li>Your email address, or a phone number on the demo request.</li>
        <li>Your organisation's name, on the demo request only.</li>
        <li>The message you write.</li>
        <li>The kind of request (contact or demo), the page you sent it from, and the time it was sent.</li>
      </ul>
      <p>From the browser: your light or dark choice is kept locally on your device, in the browser's local storage, and is used only to show the site the way you picked.</p>

      <h2>What we do not collect</h2>
      <ul>
        <li>No analytics tools and no visit tracking.</li>
        <li>No advertising cookies and no pixels from ad networks.</li>
        <li>No third-party scripts running in the site's pages.</li>
        <li>No recording of individual visits or browsing behaviour.</li>
      </ul>

      <h2>Why we collect it</h2>
      <p>To reply to your enquiry, or to arrange a demo for your organisation. There is no mailing list, no marketing email, and your details are not used for any other purpose.</p>

      <h2>Where it is stored, and who sees it</h2>
      <p>Messages are stored in a database on Supabase, and access is limited to the company. The hosting and database services are run by providers outside Egypt, so data may be stored on their servers outside Egypt. The data is not published on the site, is not available to its visitors, and there is no way for anyone to read other people's messages.</p>

      <h2>How long we keep it</h2>
      <p>We keep a message until the enquiry is closed, review older messages and delete what we no longer need. If you want your message deleted, email us and we will delete it.</p>

      <h2>Your rights</h2>
      <p>You can ask for a copy of what you sent, ask us to correct it, or ask us to delete it, by writing to <a href="mailto:technologybsvi@gmail.com">technologybsvi@gmail.com</a>. We answer these requests as soon as we can.</p>

      <h2>Children</h2>
      <p>The site is aimed at adults and business owners, and is not intended for children under 18.</p>

      <h2>Changes to this policy</h2>
      <p>If the practice changes, we update this page and the date above. If the change is material, we say so plainly here.</p>

      <h2>Complaints</h2>
      <p>If you have a complaint about how we handle your data, write to <a href="mailto:technologybsvi@gmail.com">technologybsvi@gmail.com</a> and we will reply and try to resolve it.</p>

      <p style="margin-top:26px"><a class="btn btn-line" href="contact.html">Contact us</a></p>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "en",
    file: "privacy.html",
    navKey: "privacy",
    title: "Privacy policy | BSVI Technology",
    desc: "What the BSVI Technology site collects, why, where it is stored, who can see it, and how to ask for a copy, a correction or deletion.",
    body,
  });
}
