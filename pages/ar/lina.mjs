import { arrow, frame } from "../../gen/shell.mjs";
import { productPage } from "../../gen/product.mjs";

const APP = "https://bsvi-technology.github.io/lina/";
const A = "../../";

const NAV = [
  ["#product", "التطبيق", "product"],
  ["#screens", "الشاشات", "screens"],
  ["#install", "التثبيت", "install"],
  ["#privacy", "الخصوصية", "privacy"],
  ["#faq", "أسئلة", "faq"],
];

const body = `
<section class="phero2">
  <div class="wrap">
    <div class="phero2-in">
      <div class="phero2-copy reveal">
        <p class="pkicker"><span class="dot"></span>تطبيق مجاني · للعرايس والعروسين</p>
        <h1>قايمة تجهيز الجواز، من أول بند لآخر <em>مليم</em>.</h1>
        <p class="lede">Lina تطبيق مجاني للعرايس والعروسين. بتحط كل بنود التجهيز في مكان واحد، والميزانية بتتحدث لوحدها، والذهب بالوزن والعيار، والضمانات بصور وتنبيهات. وفي الآخر ورقة منقولات مرتبة تطلع من بياناتكم الحقيقية.</p>
        <div class="btn-row">
          <a class="btn btn-solid" href="${APP}" target="_blank" rel="noopener">افتح التطبيق ${arrow}</a>
          <a class="btn btn-line" href="#install">إزاي تثبته على الموبايل ${arrow}</a>
        </div>
        <div class="phero2-meta">
          <span>مجاني بالكامل</span>
          <span>بدون إعلانات</span>
          <span>يشتغل أوفلاين</span>
        </div>
      </div>
      <div class="phero2-fig reveal">
        <div class="phone">
          <img src="${A}assets/img/lina-entry-ar.png" alt="تطبيق Lina على شاشة موبايل" width="390" height="844" loading="eager" decoding="async">
        </div>
      </div>
    </div>
  </div>
</section>

<section class="psec" id="product">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">01 — ما يفعله Lina</p>
      <h2>بدل الشيتات والدفاتر والصور على واتساب</h2>
      <p class="lede">التجهيز بيتم على مدى شهور، وبيشارك فيه أكتر من حد. Lina بيخلي كل بند وكل مليم وكل ضمان في مكان واحد، وكل واحد عارف اللي عليه.</p>
    </div>
    <ol class="plist reveal">
      <li><span class="n">01</span><div><h3>بنود جاهزة لكل قسم</h3><p>المطبخ، الأجهزة، المفروشات، الحمام، التشطيب، الذهب. تختار من الجاهز أو تكتب بنودك، والعدد والكمية محسوبين.</p></div></li>
      <li><span class="n">02</span><div><h3>ميزانية تتحدث لوحدها</h3><p>إجمالي البنود، اللي اتدفع، اللي فاضل، وفاضل من الميزانية. أرقام منفصلة عشان محدش يتلخبط.</p></div></li>
      <li><span class="n">03</span><div><h3>الذهب بالوزن والعيار</h3><p>تكتب الجرام والعيار (18 أو 21 أو 24)، والتطبيق يحسب القيمة بسعرك أنت، ويعرض إجمالي الوزن لكل عيار.</p></div></li>
      <li><span class="n">04</span><div><h3>ضمانات بصور وتنبيهات</h3><p>ترفع صورة الضمان، وتكتب رقمه، ويجيلك تنبيه قبل ما الضمان يخلص. وسجل لكل تغيير في السعر.</p></div></li>
      <li><span class="n">05</span><div><h3>مسؤول لكل بند</h3><p>كل بند ليه مسؤول: العروسة، العريس، أو مشترك، مع تفصيل المجاميع لكل واحد عشان مفيش لخبطة.</p></div></li>
      <li><span class="n">06</span><div><h3>قايمة منقولات PDF</h3><p>ورقة مرتبة بنفس ترتيب قايمة المنقولات المعتاد، جاهزة للمراجعة مع المحامي، أو للطبع، أو للإرسال على واتساب.</p></div></li>
      <li><span class="n">07</span><div><h3>شريك مربوط بالكود</h3><p>تربط حساب شريكك بكود، وتشوفوا نفس القايمة، وكل تعديل مسجّل بمين عمله وإمتى.</p></div></li>
      <li><span class="n">08</span><div><h3>عربون وسجل رحلتك</h3><p>سجل للعربون وشرط الاسترداد، وقسم «رحلتنا» بيجمع خطوات التجهيز وما بعد الجواز في ترتيب واحد.</p></div></li>
    </ol>
  </div>
</section>

<section class="psec psec--wash" id="screens">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">02 — من التطبيق</p>
      <h2>شكل Lina</h2>
      <p class="lede">لقطات من التطبيق نفسه، من غير أي تعديل: البداية، القايمة، إضافة بند، وقايمة المنقولات.</p>
    </div>
    <div class="pshots">
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/lina-shot-list-ar.png`, alt: "قايمة التجهيز: الإجمالي والمتاح للشراء وزرار إضافة بند", url: "Lina · جهازي", w: 824, h: 1612, caption: `<b>جهازي</b><span>إجمالي القايمة، والمتاح للشراء، وزرار «إضافة بند» ظاهر من غير تمرير.</span>` })}</div>
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/lina-shot-form-ar.png`, alt: "إضافة بند: الاسم والقسم والماركة والسعر وحالة الشراء", url: "Lina · إضافة بند", w: 824, h: 1612, caption: `<b>إضافة بند</b><span>الاسم لوحده مطلوب. الماركة والسعر والدهب اختياريين، و«اتجبناه؟» هي اللي بتحدد السعر ينزل من الميزانية ولا لأ.</span>` })}</div>
            <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/lina-shot-settings-ar.png`, alt: "الإعدادات: بيانات الحساب والميزانية وتاريخ الجواز وأدوات القايمة", url: "Lina · الإعدادات", w: 824, h: 1612, caption: `<b>الإعدادات</b><span>الميزانية وتاريخ الجواز كبيانات حساب، وتحتهم «أدوات القايمة»: سجل العربون، تحميل PDF، وابعت القايمة.</span>` })}</div>
<div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/lina-shot-pdf-ar.png`, alt: "قايمة المنقولات PDF من بنودك", url: "Lina · قايمة المنقولات", w: 900, h: 1214, caption: `<b>قايمة المنقولات</b><span>PDF من بنودك الحقيقية، بنفس ترتيب القايمة المعتاد، والمجاميع متطابقة مع اللي في التطبيق.</span>` })}</div>
    </div>
  </div>
</section>

<section class="psec" id="install">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">03 — التثبيت والملفات</p>
      <h2>التطبيق، وملفات تستخدمها من أول يوم</h2>
      <p class="lede">التطبيق بيتثبت من المتصفح على الموبايل. ومعاه ملف تجهيزات لـExcel/WPS ونموذج قايمة منقولات PDF، لو حبيت تشتغل على الكمبيوتر أو تشوف الشكل قبل ما تبدأ.</p>
    </div>
    <div class="pcards">
      <article class="pcard reveal">
        <p class="pk">PWA</p>
        <h3>التطبيق على موبايلك</h3>
        <p>تطبيق ويب بيتثبت على الشاشة الرئيسية، بدون متجر تطبيقات وبدون اشتراك. يشتغل على أندرويد وآيفون.</p>
        <ul class="flist">
          <li>افتح اللينك من موبايلك: Chrome على أندرويد أو Safari على آيفون.</li>
          <li>أندرويد: من قائمة المتصفح اختار «إضافة إلى الشاشة الرئيسية». آيفون: زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».</li>
          <li>افتح الأيقونة وسجّل حسابك لو عايز قايمتك تتحفظ على السيرفر.</li>
        </ul>
        <div class="card-foot"><a class="link-arrow" href="${APP}" target="_blank" rel="noopener">افتح التطبيق ${arrow}</a></div>
      </article>
      <article class="pcard reveal">
        <p class="pk">Excel / WPS</p>
        <h3>قايمة التجهيزات — ملف Excel</h3>
        <p>ملف جاهز فيه 100 بند تجهيزات و7 أوراق: القايمة، الميزانية، متابعة الضمان، وأسعار 201 ماركة. يفتح على WPS Office أو Excel.</p>
        <ul class="flist">
          <li>نزّل الملف، هيتحفظ في مجلد التنزيلات.</li>
          <li>لو مفيش WPS Office على جهازك، نزّله من App Store أو Google Play، وهو مجاني.</li>
          <li>افتح الملف من مدير الملفات واختار «Open with WPS Office».</li>
        </ul>
        <div class="card-foot"><a class="link-arrow" href="${A}assets/files/Lina-Wedding-List-WPS.xlsx" download>نزّل الملف (xlsx · 76KB) ${arrow}</a></div>
      </article>
      <article class="pcard reveal">
        <p class="pk">PDF</p>
        <h3>نموذج قايمة المنقولات</h3>
        <p>نموذج عربي من صفحتين بنفس ترتيب قايمة المنقولات المعتاد، تشوف شكله قبل ما تعمله من بياناتك جوه التطبيق.</p>
        <ul class="flist">
          <li>افتح اللينك، الملف بيعرض في المتصفح أو بينزل على جهازك.</li>
          <li>راجعه مع الطرف التاني، وسجّل الملاحظات.</li>
          <li>بعدها اعمل الورقة من داخل التطبيق، وهتطلع من بنودك الحقيقية.</li>
          <li>الأسماء والأرقام والمبالغ اللي فيه افتراضية — للتوضيح بس.</li>
        </ul>
        <div class="card-foot"><a class="link-arrow" href="${A}assets/files/lina-deed-sample-ar.pdf" target="_blank" rel="noopener">افتح النموذج (PDF · صفحتين) ${arrow}</a></div>
      </article>
    </div>
  </div>
</section>

<section class="psec psec--wash" id="privacy">
  <div class="wrap">
    <div class="grid g2 reveal" style="gap:clamp(24px,4vw,60px);align-items:start">
      <div>
        <p class="pnum">04 — الخصوصية والسعر</p>
        <h2 style="margin-top:14px">مجاني، بدون إعلانات، وبياناتك معاك</h2>
        <p class="lede" style="margin-top:16px">التطبيق مجاني بالكامل، بدون اشتراك وبدون إعلانات. الحساب اختياري: لو سجلت، قايمتك بتتحفظ على السيرفر بحسابك، وكل حساب معزول عن التاني. ولو ما سجلتش، بياناتك بتفضل على جهازك.</p>
        <p class="lede" style="margin-top:14px">التطبيق بيفتح ويشتغل من غير نت، وأول ما النت يرجع اللي عدّلته بيترفع.</p>
      </div>
      <ul class="checks">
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

<section class="psec psec--wash" id="merchants">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">05 — قريبًا</p>
      <h2>قسم التجار جاي قريبًا</h2>
      <p class="lede">بنشتغل على جانب التجار: متجر لكل تاجر، منتجات بصور وأسعار، ودليل مرتب بالمحافظة. لسه مش مفتوح، ومفيش تسجيل للتجار دلوقتي. أول ما يبقى جاهز هنعلن هنا.</p>
    </div>
    <div class="grid g3">
      <article class="card reveal"><div class="card-top"><span class="badge">قريبًا</span></div><h3>متجر لكل تاجر</h3><p>بيانات المتجر، القسم، والعروض، في صفحة واحدة.</p></article>
      <article class="card reveal"><div class="card-top"><span class="badge">قريبًا</span></div><h3>منتجات بصور وأسعار</h3><p>كل منتج بصوره وسعره، وظاهر للعرايس والعروسين.</p></article>
      <article class="card reveal"><div class="card-top"><span class="badge">قريبًا</span></div><h3>دليل بالمحافظة</h3><p>تدور على اللي قريب منك بدل ما تسأل في الجروبات.</p></article>
    </div>
  </div>
</section>

<section class="psec" id="faq">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">05 — أسئلة متكررة</p>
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

<section class="psec psec--tight">
  <div class="wrap">
    <div class="pattr reveal">
      <div class="pattr-copy">
        <p class="pnum">منتج من الشركة</p>
        <h2>Lina من BSVI Technology</h2>
        <p>BSVI Technology شركة برمجيات تبني أنظمة قرار للمؤسسات وبرامج يومية للأفراد. Lina هو منتجها للأفراد، وقسمه هنا مستقل عن موقع الشركة: صفحته، لغته، وهويته.</p>
      </div>
      <div class="pattr-links">
        <a href="${A}index.html">${arrow}<span>موقع BSVI Technology<small>الشركة اللي بتطوّر Lina</small></span></a>
        <a href="${A}products/pvm/">${arrow}<span>قسم PVM<small>منصة ذكاء الأعمال من نفس الشركة</small></span></a>
        <a href="${A}contact.html">${arrow}<span>تواصل معنا<small>technologybsvi@gmail.com</small></span></a>
      </div>
    </div>
  </div>
</section>

<section class="pcta">
  <div class="wrap pcta-in reveal">
    <h2>ابدأ قايمتك من موبايلك</h2>
    <p>افتح Lina، ثبته على الشاشة الرئيسية، وابدأ من البنود الجاهزة أو من بنودك.</p>
    <div class="btn-row">
      <a class="btn btn-solid" href="${APP}" target="_blank" rel="noopener">افتح التطبيق ${arrow}</a>
      <a class="btn btn-line" href="${A}contact.html">ابعتلنا ملاحظاتك ${arrow}</a>
    </div>
  </div>
</section>
`;

export default function () {
  return productPage({
    key: "lina",
    lang: "ar",
    navKey: "product",
    nav: NAV,
    cta: { href: APP, label: "افتح التطبيق", external: false },
    title: "Lina — قايمة تجهيز الجواز | BSVI Technology",
    desc: "Lina تطبيق مجاني لتجهيز الجواز: بنود وميزانية وذهب وضمانات في قايمة واحدة، وقايمة منقولات PDF، ويشتغل أوفلاين على الموبايل.",
    body,
    jsonld: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Lina","url":"https://bsvi-technology.github.io/products/lina/","sameAs":"https://bsvi-technology.github.io/lina/","applicationCategory":"LifestyleApplication","operatingSystem":"Web","inLanguage":["ar","en"],"description":"قايمة تجهيز الجواز لك ولشريكك: الميزانية، المشتريات، قائمة المنقولات، والضمان في مكان واحد.","publisher":{"@type":"Organization","name":"BSVI Technology","url":"https://bsvi-technology.github.io/"}}</script>`,
  });
}
