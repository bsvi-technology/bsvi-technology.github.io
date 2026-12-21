import { page, arrow, frame } from "../../gen/shell.mjs";

const APP = "https://lina-qaema.surge.sh/";
const SAMPLE = "https://lina-qaema.surge.sh/sample/lina-deed-sample-ar.pdf";

const body = `
<section class="phero phero--lina">
  <div class="wrap">
    <nav class="crumb" aria-label="مسار الصفحة"><a href="index.html">الرئيسية</a><span class="sep">/</span><span>Lina</span></nav>
    <div class="phero-grid">
      <div class="reveal">
        <div class="phero-lockup"><span class="dual-logo"><img class="logo-main" src="assets/brand/lina-logo.svg" alt="Lina — Wedding List" width="240" height="40"><img class="logo-ink" src="assets/brand/lina-logo-ink.svg" alt="" aria-hidden="true" width="240" height="40"></span></div>
        <h1>قايمة تجهيز الجواز، من أول بند لآخر مليم.</h1>
        <p class="lede">Lina تطبيق مجاني للعرايس والعروسين. بتحط كل بنود التجهيز في مكان واحد، والميزانية بتتحدث لوحدها، والذهب بالوزن والعيار، والضمانات بصور وتنبيهات. وفي الآخر ورقة منقولات مرتبة تطلع من بياناتكم الحقيقية.</p>
        <div class="btn-row phero-actions">
          <a class="btn btn-solid" href="${APP}" target="_blank" rel="noopener">افتح التطبيق ${arrow}</a>
          <a class="btn btn-line" href="#install">إزاي تثبته على الموبايل ${arrow}</a>
        </div>
        <div class="hero-meta">
          <span>مجاني بالكامل</span>
          <span>بدون إعلانات</span>
          <span>يشتغل أوفلاين</span>
        </div>
      </div>
      <div class="reveal" style="display:flex;justify-content:center">
        <div class="phone">
          <img src="assets/img/lina-mobile.png" alt="تطبيق Lina على شاشة موبايل" width="390" height="844" loading="lazy" decoding="async">
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">01 — ما يفعله Lina</p>
      <h2>بدل الشيتات والدفاتر والصور على واتساب</h2>
      <p class="lede">التجهيز بيتم على مدى شهور، وبيشارك فيه أكتر من حد. Lina بيخلي كل بند وكل مليم وكل ضمان في مكان واحد، وكل واحد عارف اللي عليه.</p>
    </div>
    <ol class="nlist reveal">
      <li><span class="n">01</span><div><h3>بنود جاهزة لكل قسم</h3><p>المطبخ، الأجهزة، المفروشات، الحمام، التشطيب، الذهب. تختار من الجاهز أو تكتب بنودك، والعدد والكمية محسوبين.</p></div></li>
      <li><span class="n">02</span><div><h3>ميزانية تتحدث لوحدها</h3><p>إجمالي البنود، اللي اتدفع، اللي فاضل، وفاضل من الميزانية. أرقام منفصلة عشان محدش يتلخبط.</p></div></li>
      <li><span class="n">03</span><div><h3>الذهب بالوزن والعيار</h3><p>تكتب الجرام والعيار (18 أو 21 أو 24)، والتطبيق يحسب القيمة بسعرك أنت، ويعرض إجمالي الوزن لكل عيار.</p></div></li>
      <li><span class="n">04</span><div><h3>ضمانات بصور وتنبيهات</h3><p>ترفع صورة الضمان، وتكتب رقمه، ويجيلك تنبيه قبل ما الضمان يخلص. وسجل لكل تغيير في السعر.</p></div></li>
      <li><span class="n">05</span><div><h3>مسؤول لكل بند</h3><p>كل بند ليه مسؤول: العروسة، العريس، أو مشترك، مع تفصيل المجاميع لكل واحد عشان مفيش لخبطة.</p></div></li>
      <li><span class="n">06</span><div><h3>قايمة منقولات PDF</h3><p>ورقة مرتبة بنفس ترتيب قايمة المنقولات المعتاد، جاهزة للمراجعة مع المحامي، أو للطبع، أو للإرسال على واتساب.</p></div></li>
      <li><span class="n">07</span><div><h3>شريك مربوط بالكود</h3><p>تربط حساب شريكك بكود، وتشوفوا نفس القايمة، وكل تعديل مسجّل بمين عمله وإمتى.</p></div></li>
      <li><span class="n">08</span><div><h3>سوق التجار حسب مدينتك</h3><p>قسم للتجار مرتب بالمحافظة والمسافة، عشان تدور على اللي قريب منك بدل ما تسأل في الجروبات.</p></div></li>
      <li><span class="n">09</span><div><h3>عربون وسجل رحلتك</h3><p>سجل للعربون وشرط الاسترداد، وقسم «رحلتنا» بيجمع خطوات التجهيز وما بعد الجواز في ترتيب واحد.</p></div></li>
    </ol>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">02 — من التطبيق</p>
      <h2>شكل Lina</h2>
      <p class="lede">لقطات من التطبيق نفسه: القايمة، الميزانية، قايمة المنقولات، ودليل التجار.</p>
    </div>
    <div class="shots">
      <div class="shot reveal">${frame({ src: "assets/img/lina-app-home.png", alt: "الرئيسية داخل التطبيق: الميزانية والبنود مقسومة على الأقسام", url: "lina-qaema · الرئيسية", w: 1600, h: 813, caption: `<b>الرئيسية</b><span>الميزانية و«فاضل منها»، إجمالي القايمة، وبنودك مقسومة على الأقسام.</span>` })}</div>
      <div class="shot reveal">${frame({ src: "assets/img/lina-app-doc.png", alt: "قائمة المنقولات: فحص الجاهزية وأزرار الحفظ والتحميل", url: "lina-qaema · قائمة المنقولات", w: 1600, h: 813, caption: `<b>قائمة المنقولات</b><span>فحص جاهزية الورقة، وتحته أزرار الحفظ والطبع وتحميل PDF.</span>` })}</div>
      <div class="shot reveal">${frame({ src: "assets/img/lina-app-market.png", alt: "تجار ومحلات: دليل مرتب بالمحافظة والمسافة", url: "lina-qaema · تجار ومحلات", w: 1600, h: 813, caption: `<b>تجار ومحلات</b><span>دليل مرتب بالمحافظة والمسافة: نقل عفش، أثاث، وأجهزة منزلية.</span>` })}</div>
      <div class="shot reveal">${frame({ src: "assets/img/lina-app-journey.png", alt: "رحلتنا: خطوات ما بعد الجواز", url: "lina-qaema · رحلتنا", w: 1600, h: 813, caption: `<b>رحلتنا</b><span>خطوات ما بعد الجواز: استلام المسكن، تغيير العنوان، التأمين، والملف الطبي.</span>` })}</div>
    </div>
  </div>
</section>

<section class="section" id="install">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">03 — التثبيت والملفات</p>
      <h2>التطبيق، وملفات تستخدمها من أول يوم</h2>
      <p class="lede">التطبيق بيتثبت من المتصفح على الموبايل. ومعاه ملف تجهيزات لـExcel/WPS ونموذج قايمة منقولات PDF، لو حبيت تشتغل على الكمبيوتر أو تشوف الشكل قبل ما تبدأ.</p>
    </div>
    <div class="grid g3">
      <article class="card reveal">
        <div class="card-top"><span class="badge">PWA</span></div>
        <h3>التطبيق على موبايلك</h3>
        <p>تطبيق ويب بيتثبت على الشاشة الرئيسية، بدون متجر تطبيقات وبدون اشتراك. يشتغل على أندرويد وآيفون.</p>
        <ul class="flist">
          <li>افتح اللينك من موبايلك: Chrome على أندرويد أو Safari على آيفون.</li>
          <li>أندرويد: من قائمة المتصفح اختار «إضافة إلى الشاشة الرئيسية». آيفون: زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».</li>
          <li>افتح الأيقونة وسجّل حسابك لو عايز قايمتك تتحفظ على السيرفر.</li>
        </ul>
        <div class="card-foot"><a class="link-arrow" href="${APP}" target="_blank" rel="noopener">افتح التطبيق ${arrow}</a></div>
      </article>
      <article class="card reveal">
        <div class="card-top"><span class="badge">Excel / WPS</span></div>
        <h3>قايمة التجهيزات — ملف Excel</h3>
        <p>ملف جاهز فيه 100 بند تجهيزات و7 أوراق: القايمة، الميزانية، متابعة الضمان، وأسعار 201 ماركة. يفتح على WPS Office أو Excel.</p>
        <ul class="flist">
          <li>نزّل الملف، هيتحفظ في مجلد التنزيلات.</li>
          <li>لو مفيش WPS Office على جهازك، نزّله من App Store أو Google Play، وهو مجاني.</li>
          <li>افتح الملف من مدير الملفات واختار «Open with WPS Office».</li>
        </ul>
        <div class="card-foot"><a class="link-arrow" href="assets/files/Lina-Wedding-List-WPS.xlsx" download>نزّل الملف (xlsx · 76KB) ${arrow}</a></div>
      </article>
      <article class="card reveal">
        <div class="card-top"><span class="badge">PDF</span></div>
        <h3>نموذج قايمة المنقولات</h3>
        <p>نموذج عربي من صفحتين بنفس ترتيب قايمة المنقولات المعتاد، تشوف شكله قبل ما تعمله من بياناتك جوه التطبيق.</p>
        <ul class="flist">
          <li>افتح اللينك، الملف بيعرض في المتصفح أو بينزل على جهازك.</li>
          <li>راجعه مع الطرف التاني، وسجّل الملاحظات.</li>
          <li>بعدها اعمل الورقة من داخل التطبيق، وهتطلع من بنودك الحقيقية.</li>
        </ul>
        <div class="card-foot"><a class="link-arrow" href="${SAMPLE}" target="_blank" rel="noopener">افتح النموذج (PDF · صفحتين) ${arrow}</a></div>
      </article>
    </div>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="grid g2" style="gap:clamp(24px,4vw,60px);align-items:start">
      <div class="reveal">
        <p class="eyebrow">04 — الخصوصية والسعر</p>
        <h2 style="margin-top:14px">مجاني، بدون إعلانات، وبياناتك معاك</h2>
        <p class="lede" style="margin-top:16px">التطبيق مجاني بالكامل، بدون اشتراك وبدون إعلانات. الحساب اختياري: لو سجلت، قايمتك بتتحفظ على السيرفر بحسابك، وكل حساب معزول عن التاني. ولو ما سجلتش، بياناتك بتفضل على جهازك.</p>
        <p class="lede" style="margin-top:14px">التطبيق بيفتح ويشتغل من غير نت، وأول ما النت يرجع اللي عدّلته بيترفع.</p>
      </div>
      <ul class="checks reveal">
        <li><span class="tick"></span><span><b>بدون اشتراك:</b> مفيش نسخة مدفوعة ولا حدود على عدد البنود.</span></li>
        <li><span class="tick"></span><span><b>بدون إعلانات:</b> مفيش إعلانات ولا بيع بيانات.</span></li>
        <li><span class="tick"></span><span><b>حساب معزول:</b> قايمة كل حساب لوحدها، ومحدش يشوف قايمة حد تاني.</span></li>
        <li><span class="tick"></span><span><b>يشتغل أوفلاين:</b> تفتح التطبيق وتسجل بنودك من غير نت.</span></li>
      </ul>
    </div>
    <div class="note reveal" style="margin-top:clamp(26px,4vw,44px)">
      <span class="dot"></span>
      <span><b>ملاحظة مهمة:</b> ورقة قايمة المنقولات اللي بيطلعها التطبيق مسودة تنظيمية بين الطرفين، بتتراجع وتتوقع وتتوثّق. الطبع لوحده مش بيخليها مستندًا رسميًا، ولو محتاجين مستندًا رسميًا استشيروا محاميًا مصريًا.</span>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">05 — أسئلة متكررة</p>
      <h2>قبل ما تبدأ</h2>
    </div>
    <div class="faq reveal">
      <details><summary>محتاج أحمل التطبيق من متجر؟</summary><div class="a">لأ. Lina تطبيق ويب بيتثبت على الشاشة الرئيسية من المتصفح، ويفتح زي أي تطبيق. مفيش متجر ولا اشتراك.</div></details>
      <details><summary>بياناتي بتتحفظ فين؟</summary><div class="a">لو سجلت حساب، قايمتك بتتحفظ على السيرفر بحسابك، وكل حساب معزول عن التاني. ولو ما سجلتش، بياناتك بتفضل على جهازك.</div></details>
      <details><summary>ورقة المنقولات مستند رسمي؟</summary><div class="a">لأ. هي مسودة تنظيمية بين الطرفين، بتتراجع وتتوقع وتتوثّق. الطبع لوحده مش بيخليها مستندًا رسميًا.</div></details>
      <details><summary>ينفع أشارك القايمة مع شريكي؟</summary><div class="a">أيوه، من «أضف شريك»: تدخل اسمه ورقمه، بيجيله كود، وبعد ما يدخله الحسابين بيرتبطوا والقايمة بتتزامن، وكل تعديل مسجّل.</div></details>
    </div>
  </div>
</section>

<section class="cta-band">
  <div class="wrap cta-inner reveal">
    <h2>ابدأ قايمتك من موبايلك</h2>
    <p>افتح Lina، ثبته على الشاشة الرئيسية، وابدأ من البنود الجاهزة أو من بنودك.</p>
    <div class="btn-row">
      <a class="btn btn-solid" href="${APP}" target="_blank" rel="noopener">افتح التطبيق ${arrow}</a>
      <a class="btn btn-line" href="contact.html">ابعتلنا ملاحظاتك ${arrow}</a>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "ar",
    file: "lina.html",
    navKey: "lina",
    title: "Lina — قايمة تجهيز الجواز | BSVI Technology",
    desc: "Lina تطبيق مجاني لتجهيز الجواز: بنود وميزانية وذهب وضمانات في قايمة واحدة، وقايمة منقولات PDF، ويشتغل أوفلاين على الموبايل.",
    body,
    jsonld: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Lina","url":"https://lina-qaema.surge.sh/","applicationCategory":"LifestyleApplication","operatingSystem":"Web","inLanguage":["ar","en"],"description":"قايمة تجهيز الجواز لك ولشريكك: الميزانية، المشتريات، قائمة المنقولات، والضمان في مكان واحد.","publisher":{"@type":"Organization","name":"BSVI Technology","url":"https://bassem-moustafa-eg.github.io/bsvi-site/"}}</script>`,
  });
}
