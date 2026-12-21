import { page, arrow, frame } from "../../gen/shell.mjs";

const DEMO = "https://bassem-moustafa-eg.github.io/bsvi-demo/";

const body = `
<section class="phero phero--pvm">
  <div class="wrap">
    <nav class="crumb" aria-label="مسار الصفحة"><a href="index.html">الرئيسية</a><span class="sep">/</span><span>PVM</span></nav>
    <div class="phero-grid">
      <div class="reveal">
        <div class="phero-lockup"><span class="dual-logo"><img class="logo-main" src="assets/brand/pvm-logo.svg" alt="PVM — Business Intelligence" width="290" height="40"><img class="logo-ink" src="assets/brand/pvm-logo-ink.svg" alt="" aria-hidden="true" width="290" height="40"></span></div>
        <h1>أرقام كل الفروع في سجل واحد، ومفيش رقم يوصل للقرار قبل ما يُعتمد.</h1>
        <p class="lede">PVM منصة ذكاء أعمال للمؤسسات اللي بتدير أكتر من فرع. بتجمع بيانات الفروع، بتمررها على مراجعة واعتماد، وبتطلع منها مؤشرات وتقارير تقدر تبني عليها قرار: مين أحسن فرع، فين الخسارة بتتكرر، وإيه اللي محتاج تدخّل الأسبوع الجاي.</p>
        <div class="btn-row phero-actions">
          <a class="btn btn-solid" href="${DEMO}" target="_blank" rel="noopener">افتح النسخة التجريبية ${arrow}</a>
          <a class="btn btn-line" href="request.html">اطلب عرضًا للمؤسسة ${arrow}</a>
        </div>
      </div>
      <div class="reveal">
        ${frame({
          src: "assets/img/pvm-overview.png",
          alt: "لوحة المؤسسة في PVM",
          url: "bsvi-demo · لوحة المؤسسة",
          caption: `<b>بيئة العرض</b><span>«الواحة للتجارة» — 18 فرعًا، بيانات افتراضية.</span>`,
        })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">01 — المشكلة</p>
      <h2>الرقم بيوصل للقرار قبل ما يتأكد</h2>
      <p class="lede">في المؤسسة متعددة الفروع، المشكلة مش قلة البيانات. المشكلة إن كل إدارة عندها تعريف مختلف لنفس المؤشر، والقرار بيتاخد على رقم لسه قابل للتغيير.</p>
    </div>
    <ol class="nlist reveal">
      <li><span class="n">01</span><div><h3>أرقام متفرقة</h3><p>كل فرع بيبعت ملفه، والإدارة بتجمعهم بإيدها. أي تعديل بعد كده بيضيع، ومحدش عارف الرقم النهائي جه منين.</p></div></li>
      <li><span class="n">02</span><div><h3>تعريفات مختلفة</h3><p>مؤشر «صافي الربح» أو «نسبة التحصيل» بيتحسب بطريقتين مختلفتين، والاجتماع بيضيع في جدال على التعريف بدل القرار.</p></div></li>
      <li><span class="n">03</span><div><h3>قرار على رقم غير معتمد</h3><p>رقم الفرع بيوصل للمدير قبل مراجعته، والقرار بياخد على أرقام لسه قابلة للتغيير، ومحدش يقدر يتابع مين اعتمد إيه.</p></div></li>
    </ol>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">02 — ما يفعله PVM</p>
      <h2>ثمانية أشياء، من إدخال الفرع للتقرير</h2>
      <p class="lede">كل خطوة مسجّلة، وكل رقم بيرجع لصاحبه.</p>
    </div>
    <ol class="nlist reveal">
      <li><span class="n">01</span><div><h3>سجل مؤشرات واحد</h3><p>كل مؤشر ليه تعريف ومصدر حساب واحد على مستوى المؤسسة، فأي رقم في أي شاشة بيرجع لنفس التعريف.</p></div></li>
      <li><span class="n">02</span><div><h3>مراجعة واعتماد</h3><p>إدخال، ثم مراجعة، ثم اعتماد بمستويين. النظام يمنع الشخص من اعتماد إدخاله بنفسه، ويحفظ سجل كل خطوة.</p></div></li>
      <li><span class="n">03</span><div><h3>صحة الفرع</h3><p>ترتيب الفروع بمقارنة عادلة بين فروع مختلفة الحجم، بدل ما الفرع الكبير يبان دايمًا الأفضل.</p></div></li>
      <li><span class="n">04</span><div><h3>إنذار مبكر</h3><p>تنبيه على المؤشر اللي خرج عن الحد، قبل ما يتحول إلى خسارة الشهر الجاي، مع سبب الانحراف.</p></div></li>
      <li><span class="n">05</span><div><h3>خطط عمل</h3><p>لكل انحراف خطة، ومسؤول، وموعد إغلاق، ومتابعة لحد ما تقفل. الخطة مربوطة بالرقم اللي أنتجها.</p></div></li>
      <li><span class="n">06</span><div><h3>تقارير PDF</h3><p>تقرير عربي بمقاس A4، جاهز للطباعة أو للاجتماع، وبيقول لو فيه خانة ناقصة بدل ما يخمّن رقم.</p></div></li>
      <li><span class="n">07</span><div><h3>روابط للمستثمرين</h3><p>رابط عرض فقط، يفتح على أرقام محددة بدون أي صلاحية تعديل، وينتهي لما تقرر.</p></div></li>
      <li><span class="n">08</span><div><h3>عربي وإنجليزي</h3><p>الواجهة كاملة من اليمين لليسار، ومعاها نسخة إنجليزية، بنفس الأرقام وبنفس التعريفات.</p></div></li>
    </ol>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="grid g2" style="gap:clamp(24px,4vw,60px);align-items:start">
      <div class="reveal">
        <p class="eyebrow">03 — لمين</p>
        <h2 style="margin-top:14px">لكل مؤسسة بتدير فروع أو أقسام</h2>
        <p class="lede" style="margin-top:16px">البرنامج بيتبني على قوالب قطاعات، كل قطاع بمؤشراته الجاهزة، وبعدها يتظبط على مؤسستك.</p>
        <div class="pill-row" style="margin-top:22px">
          <span class="pill">تمويل متناهي الصغر</span>
          <span class="pill">مطاعم وسلاسل تجزئة</span>
          <span class="pill">فنادق وأندية</span>
          <span class="pill">مصانع</span>
          <span class="pill">نقل وشحن</span>
        </div>
      </div>
      <ul class="checks reveal">
        <li><span class="tick"></span><span><b>التمويل متناهي الصغر:</b> محفظة، تحصيل، تعثر، ربحية الفرع.</span></li>
        <li><span class="tick"></span><span><b>المطاعم وسلاسل التجزئة:</b> مبيعات الفرع، هامش الربح، تكلفة التشغيل.</span></li>
        <li><span class="tick"></span><span><b>الفنادق والأندية:</b> إشغال، إيراد لكل وحدة، تكلفة الخدمة.</span></li>
        <li><span class="tick"></span><span><b>المصانع والنقل والشحن:</b> طاقة إنتاجية، تكلفة الوحدة، التزام المواعيد.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">04 — كيف يعمل</p>
      <h2>ثلاث خطوات، ومفيش خطوة مخفية</h2>
    </div>
    <div class="steps reveal">
      <div class="step"><h3>الفرع يدخل</h3><p>مسؤول الفرع يدخل أرقامه من شاشة واحدة، والنظام يرفض الإدخال الناقص وبيقول الخانة الناقصة.</p></div>
      <div class="step"><h3>المراجعة والاعتماد</h3><p>المراجع يراجع، وبعدها المستوى الأعلى يعتمد. أي تعديل بعد الاعتماد بيفتح دورة جديدة، والسجل محفوظ.</p></div>
      <div class="step"><h3>القرار والتقرير</h3><p>الأرقام المعتمدة بس هي اللي بتظهر في المؤشرات والتقارير، وكل قرار بيقدر يرجع لرقمه وسجل اعتماده.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">05 — من الشاشة</p>
      <h2>شكل البرنامج</h2>
      <p class="lede">لقطات من نفس حساب العرض اللي تحت، على مؤسسة «الواحة للتجارة» التجريبية: 18 فرعًا، وكل البيانات افتراضية.</p>
    </div>
    <div class="shots">
      <div class="shot reveal">${frame({ src: "assets/img/pvm-overview.png", alt: "لوحة المؤسسة: صحة الفروع وأهم خمس ملاحظات والمؤشر المركب", url: "bsvi-demo · لوحة المؤسسة", caption: `<b>لوحة المؤسسة</b><span>صحة الفروع، وأهم خمس ملاحظات محتاجة قرار، والمؤشر المركب، في شاشة واحدة.</span>` })}</div>
      <div class="shot reveal">${frame({ src: "assets/img/pvm-branch-health.png", alt: "صحة الفروع: مقارنة بين فروع مختلفة الحجم", url: "bsvi-demo · صحة الفروع", caption: `<b>صحة الفروع</b><span>مقارنة عادلة بين فروع مختلفة الحجم: درجة الصحة ونسبة التحصيل والمتعثر أكثر من 30 يوم.</span>` })}</div>
      <div class="shot reveal">${frame({ src: "assets/img/pvm-early-warning.png", alt: "الإنذار المبكر: تنبيهات مرتبة بالمحافظة", url: "bsvi-demo · الإنذار المبكر", caption: `<b>الإنذار المبكر</b><span>تنبيهات مرتبة بالمحافظة، كل تنبيه بالسبب والخطوة المقترحة.</span>` })}</div>
      <div class="shot reveal">${frame({ src: "assets/img/pvm-manager-brief.png", alt: "موجز المدير: ملخص جاهز للاجتماع", url: "bsvi-demo · موجز المدير", caption: `<b>موجز المدير</b><span>ملخص جاهز للاجتماع، وكل رقم فيه بحسابه ومسؤوله.</span>` })}</div>
      <div class="shot wide reveal">${frame({ src: "assets/img/pvm-close.png", alt: "الإقفال الشهري: الإيراد والتسويات وسجل التعديل", url: "bsvi-demo · الإقفال الشهري", caption: `<b>الإقفال الشهري</b><span>الإيراد والتسويات وسجل التعديل وفارق الإقفال، في شاشة واحدة مقفولة بالتاريخ.</span>` })}</div>
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="demo reveal">
      <div>
        <p class="eyebrow">06 — الوصول</p>
        <h2 style="margin-top:14px">افتح البيئة التجريبية في أربع خطوات</h2>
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
      <ol class="nlist">
        <li><span class="n">01</span><div><h3>افتح اللينك</h3><p>من متصفح حديث: Chrome أو Edge أو Safari، على الكمبيوتر أو الموبايل.</p></div></li>
        <li><span class="n">02</span><div><h3>اختار اللغة</h3><p>عربي أو English من أعلى الشاشة، والاتجاه بيتظبط لوحده.</p></div></li>
        <li><span class="n">03</span><div><h3>سجّل الدخول بحساب العرض</h3><p>الحساب للقراءة فقط. صلاحيات التعديل بتتمنح من مسؤول المؤسسة، ومفيش تسجيل ذاتي.</p></div></li>
        <li><span class="n">04</span><div><h3>ابدأ من «نظرة عامة»</h3><p>وبعدها «صحة الفروع» و«الإنذار المبكر». التنقل كله من القائمة على اليمين.</p></div></li>
      </ol>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">07 — أسئلة متكررة</p>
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

<section class="cta-band">
  <div class="wrap cta-inner reveal">
    <h2>شوف PVM على بيانات نموذجية</h2>
    <p>افتح البيئة التجريبية وامشي على دورة كاملة، أو اطلب عرضًا لمؤسستك ونجهزه على بياناتك.</p>
    <div class="btn-row">
      <a class="btn btn-solid" href="${DEMO}" target="_blank" rel="noopener">افتح النسخة التجريبية ${arrow}</a>
      <a class="btn btn-line" href="request.html">اطلب عرضًا للمؤسسة ${arrow}</a>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "ar",
    file: "pvm.html",
    navKey: "pvm",
    title: "PVM — ذكاء أعمال متعدد الفروع | BSVI Technology",
    desc: "PVM منصة ذكاء أعمال للمؤسسات متعددة الفروع: مؤشرات بتعريف واحد، مراجعة واعتماد بمستويين، صحة الفرع، إنذار مبكر، وتقارير PDF عربية.",
    body,
    jsonld: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"PVM","url":"https://bassem-moustafa-eg.github.io/bsvi-demo/","applicationCategory":"BusinessApplication","operatingSystem":"Web","inLanguage":["ar","en"],"description":"منصة ذكاء أعمال للمؤسسات متعددة الفروع: مؤشرات بتعريف واحد، مراجعة واعتماد، صحة الفرع، وإنذار مبكر.","publisher":{"@type":"Organization","name":"BSVI Technology","url":"https://bassem-moustafa-eg.github.io/bsvi-site/"}}</script>`,
  });
}
