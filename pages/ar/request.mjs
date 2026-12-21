import { page, arrow } from "../../gen/shell.mjs";

const body = `
<section class="phero phero--pvm">
  <div class="wrap">
    <nav class="crumb" aria-label="مسار الصفحة"><a href="index.html">الرئيسية</a><span class="sep">/</span><span>طلب عرض</span></nav>
    <h1>اطلب عرضًا لمؤسستك</h1>
    <p class="lede">اكتب بياناتك ورسالتك، والطلب بيوصلنا على technologybsvi@gmail.com. بنرد على العنوان اللي هتكتبه، وبعدها بنحدد موعد نعرض فيه البرنامج على بيانات مؤسستك.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="contact-grid">
      <form class="form-card reveal" id="contactForm" data-lang="ar" data-kind="demo" novalidate>
        <div class="field">
          <label for="name">الاسم</label>
          <input id="name" name="name" type="text" autocomplete="name" maxlength="80" placeholder="اسمك" required>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="contact">العنوان (إيميل أو موبايل)</label>
            <input id="contact" name="contact" type="text" maxlength="120" placeholder="name@example.com" required>
          </div>
          <div class="field">
            <label for="companyName">اسم الشركة</label>
            <input id="companyName" name="companyName" type="text" autocomplete="organization" maxlength="120" placeholder="اسم المؤسسة" required>
          </div>
        </div>
        <div class="field">
          <label for="message">الرسالة</label>
          <textarea id="message" name="message" rows="6" maxlength="2000" placeholder="عدد الفروع، القطاع، وإيه اللي محتاج تشوفه في العرض…" required></textarea>
        </div>
        <div class="hp" aria-hidden="true"><label>hp<input name="hp" type="text" tabindex="-1" autocomplete="off"></label></div>
                <div class="consent">
          <input id="consent" name="consent" type="checkbox" required>
          <label for="consent">أوافق على معالجة بياناتي كما هو موضح في <a href="privacy.html">سياسة الخصوصية</a>، للرد على طلبي فقط.</label>
        </div>
<button class="btn btn-solid" id="sendBtn" type="submit">ابعت الطلب ${arrow}</button>
        <p class="form-note">بنستخدم البيانات دي للرد عليك بس. مفيش رسائل تسويقية. التفاصيل في <a href="privacy.html">سياسة الخصوصية</a>.</p>
        <div class="form-state success" id="okBox" hidden role="status"><b>✓</b><span>وصلنا طلبك، وهنرد عليك على العنوان اللي كتبته.</span></div>
        <div class="form-state error" id="errBox" hidden role="alert"><b>!</b><span>مش قادرين نبعت الطلب دلوقتي. جرّب تاني، أو اكتبلنا مباشرة على technologybsvi@gmail.com.</span></div>
      </form>
      <aside class="aside-card reveal">
        <h2>الطلب بيمشي إزاي</h2>
        <ul class="aside-list">
          <li><span class="n">01</span><span>بنقرأ الطلب ونرد على العنوان اللي كتبته.</span></li>
          <li><span class="n">02</span><span>بنحدد موعد مناسب للعرض، أونلاين أو في مقركم.</span></li>
          <li><span class="n">03</span><span>بنجهز بيئة العرض على قطاع مؤسستك، ونمشي على دورة كاملة: إدخال، مراجعة، اعتماد، وتقرير.</span></li>
        </ul>
        <hr class="hair" style="margin-block:6px">
        <p style="font-size:.9rem">مستعجل؟ افتح البيئة التجريبية دلوقتي وشوف البرنامج على بيانات نموذجية.</p>
        <a class="btn btn-line btn-sm" href="https://bassem-moustafa-eg.github.io/bsvi-demo/" target="_blank" rel="noopener">افتح النسخة التجريبية ${arrow}</a>
        <a class="mail-link" href="mailto:technologybsvi@gmail.com">technologybsvi@gmail.com</a>
      </aside>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "ar",
    file: "request.html",
    navKey: "contact",
    title: "اطلب عرضًا للمؤسسة | BSVI Technology",
    desc: "اطلب عرضًا لـPVM لمؤسستك: اكتب بياناتك وعدد الفروع والقطاع، والطلب بيوصل على technologybsvi@gmail.com.",
    body,
    form: true,
  });
}
