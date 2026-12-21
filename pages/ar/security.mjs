import { page, arrow } from "../../gen/shell.mjs";

const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumb" aria-label="مسار الصفحة"><a href="index.html">الرئيسية</a><span class="sep">/</span><span>الأمان والثقة</span></nav>
    <h1>بنقول اللي متطبق، ونسكت عن اللي مش متطبق.</h1>
    <p class="lede">الصفحة دي مش قايمة شهادات. هي قايمة ضوابط شغالة في الموقع النهارده، وكل واحدة مكتوب جنبها إزاي اتأكدنا منها. واللي مش موجود عندنا مكتوب في الآخر بالاسم كمان، عشان محدش يفتكره.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">01 — الموقع</p>
      <h2>اللي بيحصل لما تفتح صفحة</h2>
    </div>
    <ul class="checks reveal">
      <li><b>HTTPS على كل الصفحات.</b> الموقع بيتقدّم من GitHub Pages بشهادة TLS، ومفيش أي طلب بيتحول لـHTTP. اتأكدنا بطلب مباشر لكل صفحة.</li>
      <li><b>مفيش سكربتات خارجية.</b> كل ملف بيحمّله الموقع من نفس النطاق، والخطوط مستضافة معانا. مفيش تحليلات، ولا بيكسلات إعلانات، ولا أدوات تتبع من أي نوع. اتأكدنا بفحص كل صفحة على حدة.</li>
      <li><b>مفيش كوكيز.</b> تفضيل الوضع الليلي أو النهاري بيتحفظ على جهازك لوحده، ومش بيتبعت لأي سيرفر.</li>
      <li><b>مفيش حسابات على الموقع.</b> مفيش تسجيل دخول ولا بروفايل ولا صفحات خاصة، فمفيش كلمة سر تتسرق أصلًا.</li>
    </ul>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">02 — الرسائل</p>
      <h2>اللي بيحصل لما تبعت النموذج</h2>
    </div>
    <ul class="checks reveal">
      <li><b>البيانات بتروح لقاعدة بيانات مباشرة عبر HTTPS.</b> النموذج بيبعت على قاعدة Postgres مستضافة في منطقة لندن (eu-west-2)، من غير أي وسيط تاني.</li>
      <li><b>مفيش زائر يقدر يقرا الرسائل.</b> المفتاح اللي في الصفحة بيسمح بالإضافة بس. أي محاولة قراءة مباشرة على الجدول بترجع 401. اتأكدنا بمحاولة قراءة فعلية.</li>
      <li><b>تحقق من المدخلات على السيرفر، مش في المتصفح بس.</b> الجدول عليه تسع قيود على الطول والشكل، وحقل مصيدة للبوتات. سبع رسائل مغلوطة اتجربت، كلها اترفضت بالكود 400.</li>
      <li><b>حد للإرسال.</b> 3 رسائل كتير من نفس العنوان في 10 دقايق، و15 رسالة في الدقيقة للموقع كله. الرسالة الزيادة بترجع rate_limited. اتجربت في معاملة منفصلة.</li>
      <li><b>الموافقة قبل الإرسال.</b> مفيش رسالة بتتبعت من غير تأشير صندوق الموافقة، وسياسة الخصوصية مكتوبة قبل كده ومربوطة في النموذج.</li>
      <li><b>الإشعارات بالإيميل بتخرج من مزوّد بريد (Brevo)،</b> وبتوصل على technologybsvi@gmail.com. البيانات نفسها بتفضل في قاعدة البيانات، مش في صندوق البريد.</li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">03 — المنتجات</p>
      <h2>PVM وLina</h2>
    </div>
    <ul class="checks reveal">
      <li><b>بيانات العرض في PVM وهمية.</b> المؤسسة اللي في النسخة التجريبية مؤسسة عرض، وبياناتها مش بيانات عميل حقيقي.</li>
      <li><b>حساب الضيف مش بيقرا الجداول مباشرة.</b> في بيئة العرض، القراءة المباشرة بترجع صفر صفوف، والبيانات بتوصل من خلال دوال على السيرفر.</li>
      <li><b>Lina بتشتغل أوفلاين على الموبايل.</b> القايمة والبنود بتتفتح من غير إنترنت، والمزامنة بتحصل لما الاتصال يرجع.</li>
      <li><b>حذف الحساب من جوه التطبيق.</b> في Lina، الحساب بيتحذف من الإعدادات بتأكيد مكتوب، والقرار مش مخفي في إيميل للدعم.</li>
    </ul>
  </div>
</section>

<section class="section band-soft">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">04 — بصراحة</p>
      <h2>اللي مش عندنا</h2>
      <p class="lede" style="margin-top:14px">الجزء ده أهم من اللي فوق. الشركة صغيرة، والادعاء اللي مش متطبق بيضر أكتر من غيابه.</p>
    </div>
    <ul class="checks reveal">
      <li>مفيش شهادة ISO 27001 ولا SOC 2، ومفيش تقرير اختبار اختراق من طرف مستقل.</li>
      <li>مفيش تعهد بزمن تشغيل (SLA) مكتوب، ولا فريق أمن على مدار الساعة.</li>
      <li>مفيش اتفاقية معالجة بيانات (DPA) موقعة مع عملاء لسه — بنعملها لما يبقى فيه عميل محتاجها.</li>
      <li>مفيش تشفير إضافي من عندنا على مستوى الحقول فوق اللي بيوفره مزوّد قاعدة البيانات.</li>
    </ul>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="grid g2" style="gap:clamp(24px,4vw,60px);align-items:center">
      <div class="reveal">
        <p class="eyebrow">05 — الإبلاغ</p>
        <h2 style="margin-top:14px">لو لقيت مشكلة أمنية</h2>
        <p class="lede" style="margin-top:16px">ابعت على الإيميل اللي تحت، واكتب فيه إيه اللي لقيته وإزاي تكرره، ومن غير ما تفتح بيانات حد تاني. بنرد على تقارير الأمان، وبنقولك بصراحة إذا كانت المشكلة في نطاقنا أو لأ.</p>
      </div>
      <div class="aside-card reveal">
        <h2>البريد المباشر</h2>
        <a class="mail-link" href="mailto:technologybsvi@gmail.com">technologybsvi@gmail.com</a>
        <div class="btn-row" style="margin-top:8px">
          <a class="btn btn-solid" href="contact.html">ابعت رسالة من الموقع ${arrow}</a>
        </div>
      </div>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "ar",
    file: "security.html",
    navKey: "security",
    title: "الأمان والثقة | BSVI Technology",
    desc: "الضوابط المتطبقة فعلًا في موقع BSVI Technology وبياناته، وإزاي اتأكدنا منها، وقايمة واضحة باللي مش عندنا.",
    body,
  });
}
