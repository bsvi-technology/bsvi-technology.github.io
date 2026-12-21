import { page, arrow } from "../../gen/shell.mjs";

const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumb" aria-label="مسار الصفحة"><a href="index.html">الرئيسية</a><span class="sep">/</span><span>تواصل</span></nav>
    <h1>ابعتلنا رسالة</h1>
    <p class="lede">اكتب اسمك وإيميلك ورسالتك، والرسالة بتوصلنا على technologybsvi@gmail.com. بنستخدم البيانات دي للرد عليك بس.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="contact-grid">
      <form class="form-card reveal" id="contactForm" data-lang="ar" data-kind="contact" novalidate>
        <div class="field">
          <label for="name">الاسم</label>
          <input id="name" name="name" type="text" autocomplete="name" maxlength="80" placeholder="اسمك" required>
        </div>
        <div class="field">
          <label for="email">الإيميل</label>
          <input id="email" name="email" type="email" autocomplete="email" maxlength="120" placeholder="name@example.com" required dir="ltr">
        </div>
        <div class="field">
          <label for="message">الرسالة</label>
          <textarea id="message" name="message" rows="6" maxlength="2000" placeholder="اكتب رسالتك هنا…" required></textarea>
        </div>
        <div class="hp" aria-hidden="true"><label>hp<input name="hp" type="text" tabindex="-1" autocomplete="off"></label></div>
                <div class="consent">
          <input id="consent" name="consent" type="checkbox" required>
          <label for="consent">أوافق على معالجة بياناتي كما هو موضح في <a href="privacy.html">سياسة الخصوصية</a>، للرد على طلبي فقط.</label>
        </div>
<button class="btn btn-solid" id="sendBtn" type="submit">ابعت الرسالة ${arrow}</button>
        <p class="form-note">بنستخدم البيانات دي للرد عليك بس. مفيش رسائل تسويقية. التفاصيل في <a href="privacy.html">سياسة الخصوصية</a>.</p>
        <div class="form-state success" id="okBox" hidden role="status"><b>✓</b><span>وصلتنا رسالتك، وهنرد عليك على الإيميل اللي كتبته.</span></div>
        <div class="form-state error" id="errBox" hidden role="alert"><b>!</b><span>مش قادرين نبعت الرسالة دلوقتي. جرّب تاني، أو اكتبلنا مباشرة على technologybsvi@gmail.com.</span></div>
      </form>
      <aside class="aside-card reveal">
        <h2>أو مباشرة</h2>
        <p style="font-size:.93rem">لو مش عايز تستخدم الفورم، اكتبلنا على الإيميل.</p>
        <a class="mail-link" href="mailto:technologybsvi@gmail.com">technologybsvi@gmail.com</a>
        <hr class="hair" style="margin-block:6px">
        <h2 style="font-size:.95rem">بخصوص إيه؟</h2>
        <ul class="aside-list">
          <li><span class="n">01</span><span>استفسار عن PVM أو طلب عرض لمؤسستك.</span></li>
          <li><span class="n">02</span><span>ملاحظة أو مشكلة في تطبيق Lina.</span></li>
          <li><span class="n">03</span><span>أي شيء تاني يخص الشركة أو منتجاتها.</span></li>
        </ul>
      </aside>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "ar",
    file: "contact.html",
    navKey: "contact",
    title: "تواصل معنا | BSVI Technology",
    desc: "ابعت رسالة لفريق BSVI Technology — توصل على technologybsvi@gmail.com، وهنرد عليك على نفس الإيميل.",
    body,
    form: true,
  });
}
