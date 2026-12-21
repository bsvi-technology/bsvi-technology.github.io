import { arrow, frame } from "../../gen/shell.mjs";
import { productPage } from "../../gen/product.mjs";

const DEMO = "https://bassem-moustafa-eg.github.io/bsvi-demo/";
const A = "../../";

const NAV = [
  ["#product", "المنتج", "product"],
  ["#features", "المزايا", "features"],
  ["#screens", "الشاشات", "screens"],
  ["#how", "كيف يعمل", "how"],
  ["#access", "الوصول", "access"],
];

const body = `
<section class="phero2">
  <div class="wrap">
    <div class="phero2-in">
      <div class="phero2-copy reveal">
        <p class="pkicker"><span class="dot"></span>منصة ذكاء أعمال · للمؤسسات متعددة الفروع</p>
        <h1>أرقام كل الفروع في سجل واحد، ومفيش رقم يوصل للقرار قبل ما <em>يُعتمد</em>.</h1>
        <p class="lede">PVM بيجمع إدخالات الفروع، بيمررها على مراجعة واعتماد بمستويين، وبيطلع منها مؤشرات وتقارير تقدر تبني عليها قرار: مين أحسن فرع، فين الخسارة بتتكرر، وإيه اللي محتاج تدخّل الأسبوع الجاي.</p>
        <div class="btn-row">
          <a class="btn btn-solid" href="${DEMO}" target="_blank" rel="noopener">افتح النسخة التجريبية ${arrow}</a>
          <a class="btn btn-line" href="${A}request.html">اطلب عرضًا للمؤسسة ${arrow}</a>
        </div>
        <div class="phero2-meta">
          <span>مراجعة واعتماد بمستويين</span>
          <span>تقارير PDF عربية</span>
          <span>واجهة عربية وإنجليزية</span>
        </div>
      </div>
      <div class="phero2-fig reveal">
        ${frame({
          src: `${A}assets/img/pvm-overview.png`,
          alt: "لوحة المؤسسة في PVM",
          url: "bsvi-demo · لوحة المؤسسة", eager: true,
          caption: `<b>بيئة العرض</b><span>«الواحة للتجارة» — 18 فرعًا، بيانات افتراضية.</span>`,
        })}
      </div>
    </div>
    <dl class="spec-strip reveal">
      <div><dt>المستويات</dt><dd>إدخال ← مراجعة ← اعتماد بمستويين</dd></div>
      <div><dt>المؤشرات</dt><dd>تعريف واحد لكل مؤشر على مستوى المؤسسة</dd></div>
      <div><dt>المخرجات</dt><dd>تقارير A4 عربية، وموجز جاهز للاجتماع</dd></div>
      <div><dt>الوصول</dt><dd>مستخدمون بصلاحيات، ورابط عرض للمستثمرين</dd></div>
    </dl>
  </div>
</section>

<section class="psec" id="product">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">01 — المشكلة</p>
      <h2>الرقم بيوصل للقرار قبل ما يتأكد</h2>
      <p class="lede">في المؤسسة متعددة الفروع، المشكلة مش قلة البيانات. المشكلة إن كل إدارة عندها تعريف مختلف لنفس المؤشر، والقرار بيتاخد على رقم لسه قابل للتغيير.</p>
    </div>
    <ol class="plist reveal">
      <li><span class="n">01</span><div><h3>أرقام متفرقة</h3><p>كل فرع بيبعت ملفه، والإدارة بتجمعهم بإيدها. أي تعديل بعد كده بيضيع، ومحدش عارف الرقم النهائي جه منين.</p></div></li>
      <li><span class="n">02</span><div><h3>تعريفات مختلفة</h3><p>مؤشر «صافي الربح» أو «نسبة التحصيل» بيتحسب بطريقتين مختلفتين، والاجتماع بيضيع في جدال على التعريف بدل القرار.</p></div></li>
      <li><span class="n">03</span><div><h3>قرار على رقم غير معتمد</h3><p>رقم الفرع بيوصل للمدير قبل مراجعته، والقرار بيتاخد على أرقام لسه قابلة للتغيير، ومحدش يقدر يتابع مين اعتمد إيه.</p></div></li>
    </ol>
  </div>
</section>

<section class="psec psec--tight" id="features">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">02 — ما يفعله PVM</p>
      <h2>ثمانية أشياء، من إدخال الفرع للتقرير</h2>
      <p class="lede">كل خطوة مسجّلة، وكل رقم بيرجع لصاحبه.</p>
    </div>
    <div class="pcards reveal">
      <article class="pcard"><p class="pk">السجل</p><h3>سجل مؤشرات واحد</h3><p>كل مؤشر ليه تعريف ومصدر حساب واحد على مستوى المؤسسة، فأي رقم في أي شاشة بيرجع لنفس التعريف.</p></article>
      <article class="pcard"><p class="pk">الاعتماد</p><h3>مراجعة واعتماد</h3><p>إدخال، ثم مراجعة، ثم اعتماد بمستويين. النظام يمنع الشخص من اعتماد إدخاله بنفسه، ويحفظ سجل كل خطوة.</p></article>
      <article class="pcard"><p class="pk">المقارنة</p><h3>صحة الفرع</h3><p>ترتيب الفروع بمقارنة عادلة بين فروع مختلفة الحجم، بدل ما الفرع الكبير يبان دايمًا الأفضل.</p></article>
      <article class="pcard"><p class="pk">الإنذار</p><h3>إنذار مبكر</h3><p>تنبيه على المؤشر اللي خرج عن الحد، قبل ما يتحول إلى خسارة الشهر الجاي، مع سبب الانحراف.</p></article>
      <article class="pcard"><p class="pk">المتابعة</p><h3>خطط عمل</h3><p>لكل انحراف خطة، ومسؤول، وموعد إغلاق، ومتابعة لحد ما تقفل. الخطة مربوطة بالرقم اللي أنتجها.</p></article>
      <article class="pcard"><p class="pk">التقارير</p><h3>تقارير PDF</h3><p>تقرير عربي بمقاس A4، جاهز للطباعة أو للاجتماع، وبيقول لو فيه خانة ناقصة بدل ما يخمّن رقم.</p></article>
      <article class="pcard"><p class="pk">الوصول</p><h3>روابط للمستثمرين</h3><p>رابط عرض فقط، يفتح على أرقام محددة بدون أي صلاحية تعديل، وينتهي لما تقرر.</p></article>
      <article class="pcard"><p class="pk">اللغة</p><h3>عربي وإنجليزي</h3><p>الواجهة كاملة من اليمين لليسار، ومعاها نسخة إنجليزية، بنفس الأرقام وبنفس التعريفات.</p></article>
    </div>
  </div>
</section>

<section class="psec psec--wash" id="screens">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">03 — من الشاشة</p>
      <h2>شكل البرنامج</h2>
      <p class="lede">لقطات من نفس حساب العرض اللي تحت، على مؤسسة «الواحة للتجارة» التجريبية: 18 فرعًا، وكل البيانات افتراضية.</p>
    </div>
    <div class="pshots">
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/pvm-overview.png`, alt: "لوحة المؤسسة: صحة الفروع وأهم خمس ملاحظات والمؤشر المركب", url: "bsvi-demo · لوحة المؤسسة", caption: `<b>لوحة المؤسسة</b><span>صحة الفروع، وأهم خمس ملاحظات محتاجة قرار، والمؤشر المركب، في شاشة واحدة.</span>` })}</div>
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/pvm-branch-health.png`, alt: "صحة الفروع: مقارنة بين فروع مختلفة الحجم", url: "bsvi-demo · صحة الفروع", caption: `<b>صحة الفروع</b><span>مقارنة عادلة بين فروع مختلفة الحجم: درجة الصحة ونسبة التحصيل والمتعثر أكثر من 30 يوم.</span>` })}</div>
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/pvm-early-warning.png`, alt: "الإنذار المبكر: تنبيهات مرتبة بالمحافظة", url: "bsvi-demo · الإنذار المبكر", caption: `<b>الإنذار المبكر</b><span>تنبيهات مرتبة بالمحافظة، كل تنبيه بالسبب والخطوة المقترحة.</span>` })}</div>
      <div class="shot reveal">${frame({ eager: true, src: `${A}assets/img/pvm-manager-brief.png`, alt: "موجز المدير: ملخص جاهز للاجتماع", url: "bsvi-demo · موجز المدير", caption: `<b>موجز المدير</b><span>ملخص جاهز للاجتماع، وكل رقم فيه بحسابه ومسؤوله.</span>` })}</div>
      <div class="shot wide reveal">${frame({ eager: true, src: `${A}assets/img/pvm-close.png`, alt: "الإقفال الشهري: الإيراد والتسويات وسجل التعديل", url: "bsvi-demo · الإقفال الشهري", caption: `<b>الإقفال الشهري</b><span>الإيراد والتسويات وسجل التعديل وفارق الإقفال، في شاشة واحدة مقفولة بالتاريخ.</span>` })}</div>
    </div>
  </div>
</section>

<section class="psec" id="how">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">04 — كيف يعمل</p>
      <h2>ثلاث خطوات، ومفيش خطوة مخفية</h2>
    </div>
    <div class="psteps reveal">
      <div class="pstep"><h3>الفرع يدخل</h3><p>مسؤول الفرع يدخل أرقامه من شاشة واحدة، والنظام يرفض الإدخال الناقص وبيقول الخانة الناقصة.</p></div>
      <div class="pstep"><h3>المراجعة والاعتماد</h3><p>المراجع يراجع، وبعدها المستوى الأعلى يعتمد. أي تعديل بعد الاعتماد بيفتح دورة جديدة، والسجل محفوظ.</p></div>
      <div class="pstep"><h3>القرار والتقرير</h3><p>الأرقام المعتمدة بس هي اللي بتظهر في المؤشرات والتقارير، وكل قرار بيقدر يرجع لرقمه وسجل اعتماده.</p></div>
    </div>
    <div class="grid g2 reveal" style="gap:clamp(24px,4vw,60px);align-items:start;margin-top:clamp(36px,5vw,64px)">
      <div>
        <h3>لمين</h3>
        <p class="lede" style="margin-top:12px">البرنامج بيتبني على قوالب قطاعات، كل قطاع بمؤشراته الجاهزة، وبعدها يتظبط على مؤسستك.</p>
        <div class="pill-row" style="margin-top:20px">
          <span class="pill">تمويل متناهي الصغر</span>
          <span class="pill">مطاعم وسلاسل تجزئة</span>
          <span class="pill">فنادق وأندية</span>
          <span class="pill">مصانع</span>
          <span class="pill">نقل وشحن</span>
        </div>
      </div>
      <ul class="checks">
        <li><span class="tick"></span><span><b>التمويل متناهي الصغر:</b> محفظة، تحصيل، تعثر، ربحية الفرع.</span></li>
        <li><span class="tick"></span><span><b>المطاعم وسلاسل التجزئة:</b> مبيعات الفرع، هامش الربح، تكلفة التشغيل.</span></li>
        <li><span class="tick"></span><span><b>الفنادق والأندية:</b> إشغال، إيراد لكل وحدة، تكلفة الخدمة.</span></li>
        <li><span class="tick"></span><span><b>المصانع والنقل والشحن:</b> طاقة إنتاجية، تكلفة الوحدة، التزام المواعيد.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="psec psec--tight psec--wash" id="access">
  <div class="wrap">
    <div class="pdemo reveal">
      <div>
        <p class="pnum">05 — الوصول</p>
        <h2 style="margin-top:12px">افتح البيئة التجريبية في أربع خطوات</h2>
        <p class="lede" style="margin-top:14px">البيئة مؤسسة تجريبية وهمية اسمها «الواحة للتجارة — بيئة عرض»، بـ18 فرعًا في 9 محافظات، وكل البيانات فيها افتراضية.</p>
        <div class="creds">
          <div class="cred"><span class="k">الإيميل</span><span class="v">demo@pvm.demo</span><button class="copy" type="button" data-copy="demo@pvm.demo" data-copied="تم النسخ">نسخ</button></div>
          <div class="cred"><span class="k">الباسورد</span><span class="v">PvmDemo2026</span><button class="copy" type="button" data-copy="PvmDemo2026" data-copied="تم النسخ">نسخ</button></div>
        </div>
        <div class="btn-row" style="margin-top:22px">
          <a class="btn btn-solid" href="${DEMO}" target="_blank" rel="noopener">افتح النسخة التجريبية ${arrow}</a>
        </div>
        <p class="form-note">الحساب للعرض بس، مش بيعدّل ولا بيحفظ أي حاجة.</p>
      </div>
      <ol class="plist">
        <li><span class="n">01</span><div><h3>افتح اللينك</h3><p>من متصفح حديث: Chrome أو Edge أو Safari، على الكمبيوتر أو الموبايل.</p></div></li>
        <li><span class="n">02</span><div><h3>اختار اللغة</h3><p>عربي أو English من أعلى الشاشة، والاتجاه بيتظبط لوحده.</p></div></li>
        <li><span class="n">03</span><div><h3>سجّل الدخول بحساب العرض</h3><p>الحساب للقراءة فقط. صلاحيات التعديل بتتمنح من مسؤول المؤسسة، ومفيش تسجيل ذاتي.</p></div></li>
        <li><span class="n">04</span><div><h3>ابدأ من «نظرة عامة»</h3><p>وبعدها «صحة الفروع» و«الإنذار المبكر». التنقل كله من القائمة على اليمين.</p></div></li>
      </ol>
    </div>
  </div>
</section>

<section class="psec">
  <div class="wrap">
    <div class="psec-head reveal">
      <p class="pnum">06 — أسئلة متكررة</p>
      <h2>قبل ما تسأل</h2>
    </div>
    <div class="faq reveal">
      <details><summary>هل البيانات اللي في البيئة التجريبية حقيقية؟</summary><div class="a">لأ. كل الأرقام افتراضية لمؤسسة وهمية اسمها «الواحة للتجارة — بيئة عرض»، والغرض منها عرض الشاشات والمنهج، مش تحليل بيانات حقيقية.</div></details>
      <details><summary>أقدر أسجّل حساب بنفسي؟</summary><div class="a">لأ، مفيش تسجيل ذاتي. النسخة الكاملة بتتظبط على بيانات مؤسستك، والوصول بيتمنح من مسؤول المؤسسة، ومؤسسة تانية ما بتشوفش بياناتك.</div></details>
      <details><summary>البرنامج بيشتغل على الموبايل؟</summary><div class="a">أيوه، البرنامج ويب بيفتح من المتصفح على الكمبيوتر والموبايل، وواجهته عربي من اليمين لليسار بالكامل، ومعاها نسخة إنجليزية بنفس الأرقام.</div></details>
      <details><summary>التقارير تطلع إزاي؟</summary><div class="a">تقارير PDF عربية بمقاس A4، جاهزة للطباعة أو للاجتماع. ولو فيه خانة ناقصة، التقرير بيقول إنها ناقصة بدل ما يخمّن رقم.</div></details>
    </div>
  </div>
</section>

<section class="psec psec--tight">
  <div class="wrap">
    <div class="pattr reveal">
      <div class="pattr-copy">
        <p class="pnum">منتج من الشركة</p>
        <h2>PVM من BSVI Technology</h2>
        <p>BSVI Technology شركة برمجيات تبني أنظمة قرار للمؤسسات وبرامج يومية للأفراد. PVM هو منتجها للمؤسسات متعددة الفروع، وقسمه هنا مستقل عن موقع الشركة: صفحته، لغته، وهويته.</p>
      </div>
      <div class="pattr-links">
        <a href="${A}index.html">${arrow}<span>موقع BSVI Technology<small>الشركة اللي بتطوّر PVM</small></span></a>
        <a href="${A}products/lina/">${arrow}<span>قسم Lina<small>تطبيق تجهيز الجواز من نفس الشركة</small></span></a>
        <a href="${A}contact.html">${arrow}<span>تواصل معنا<small>technologybsvi@gmail.com</small></span></a>
      </div>
    </div>
  </div>
</section>

<section class="pcta">
  <div class="wrap pcta-in reveal">
    <h2>شوف PVM على بيانات نموذجية</h2>
    <p>افتح البيئة التجريبية وامشي على دورة كاملة، أو اطلب عرضًا لمؤسستك ونجهزه على بياناتك.</p>
    <div class="btn-row">
      <a class="btn btn-solid" href="${DEMO}" target="_blank" rel="noopener">افتح النسخة التجريبية ${arrow}</a>
      <a class="btn btn-line" href="${A}request.html">اطلب عرضًا للمؤسسة ${arrow}</a>
    </div>
  </div>
</section>
`;

export default function () {
  return productPage({
    key: "pvm",
    lang: "ar",
    navKey: "product",
    nav: NAV,
    cta: { href: DEMO, label: "النسخة التجريبية", external: true },
    title: "PVM — ذكاء أعمال متعدد الفروع | BSVI Technology",
    desc: "PVM منصة ذكاء أعمال للمؤسسات متعددة الفروع: مؤشرات بتعريف واحد، مراجعة واعتماد بمستويين، صحة الفرع، إنذار مبكر، وتقارير PDF عربية.",
    body,
    jsonld: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"PVM","url":"https://bsvi-technology.github.io/products/pvm/","sameAs":"https://bassem-moustafa-eg.github.io/bsvi-demo/","applicationCategory":"BusinessApplication","operatingSystem":"Web","inLanguage":["ar","en"],"description":"منصة ذكاء أعمال للمؤسسات متعددة الفروع: مؤشرات بتعريف واحد، مراجعة واعتماد، صحة الفرع، وإنذار مبكر.","publisher":{"@type":"Organization","name":"BSVI Technology","url":"https://bsvi-technology.github.io/"}}</script>`,
  });
}
