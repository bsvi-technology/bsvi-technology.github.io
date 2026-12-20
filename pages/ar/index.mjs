import { page, arrow, frame } from "../../gen/shell.mjs";

const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy reveal">
      <p class="eyebrow">شركة برمجيات · أنظمة قرار</p>
      <h1>أرقام واضحة،<br><em>قرارات</em> قابلة للتتبع.</h1>
      <p class="lede">بنبني منصات إدارة وذكاء أعمال للمؤسسات متعددة الفروع، وبرامج يومية بسيطة للأفراد. المبدأ واحد في كل منتج: رقم له تعريف واحد، يمر على مراجعة واعتماد، ويرجع لصاحبه في أي وقت.</p>
      <div class="btn-row">
        <a class="btn btn-solid" href="pvm.html">تعرّف على PVM ${arrow}</a>
        <a class="btn btn-line" href="lina.html">تعرّف على Lina ${arrow}</a>
      </div>
      <div class="hero-meta">
        <span>منتجان في السوق</span>
        <span>عربي أولًا بواجهة RTL كاملة</span>
        <span>مراجعة واعتماد قبل أي قرار</span>
      </div>
    </div>
    <div class="hero-figure reveal">
      ${frame({
        src: "assets/img/pvm-overview.png",
        alt: "لوحة المؤسسة في PVM: صحة الفروع وأهم الملاحظات والمؤشر المركب",
        url: "bsvi-demo · لوحة المؤسسة",
        caption: `<b>PVM</b><span>لوحة المؤسسة في البيئة التجريبية — 18 فرعًا في 9 محافظات، وكل البيانات افتراضية.</span>`,
      })}
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <dl class="facts reveal">
      <div><dt>الإطار</dt><dd>BSVI — إطار منشور كبحث على Zenodo</dd></div>
      <div><dt>المنتجات</dt><dd>PVM للمؤسسات متعددة الفروع، وLina للأفراد</dd></div>
      <div><dt>اللغة</dt><dd>عربي وإنجليزي بواجهة واحدة وأرقام واحدة</dd></div>
    </dl>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">01 — المنتجات</p>
      <h2>برنامجان، كل واحد بمشكلة واضحة</h2>
      <p class="lede">منصة للمؤسسات، وتطبيق للبيت. الاتنين مبنيين على نفس المنهج: تعريفات ثابتة، حساب مفتوح، وقرار يقدر أي حد يراجعه.</p>
    </div>
    <div class="grid g2">
      <article class="card reveal">
        <span class="card-accent card-accent--pvm"></span>
        <div class="card-top">
          <span class="dual-logo"><img class="logo-main" src="assets/brand/pvm-logo.svg" alt="PVM — Business Intelligence" width="290" height="40"><img class="logo-ink" src="assets/brand/pvm-logo-ink.svg" alt="" aria-hidden="true" width="290" height="40"></span>
          <span class="badge">للمؤسسات</span>
        </div>
        <h3>أرقام الفروع في سجل واحد</h3>
        <p>ذكاء أعمال للمؤسسات اللي بتدير أكتر من فرع: بتجمع إدخالات الفروع، بتمررها على مراجعة واعتماد بمستويين، وبتطلع منها مؤشرات وتقارير تقدر تبني عليها قرار.</p>
        <ul class="flist">
          <li>مؤشر بتعريف واحد على مستوى المؤسسة، فأي رقم في أي شاشة بيرجع لنفس التعريف.</li>
          <li>صحة الفرع، إنذار مبكر، وخطط عمل مربوطة بالانحراف ومسؤول وموعد إغلاق.</li>
          <li>تقارير PDF عربية بمقاس A4، وروابط عرض للمستثمرين، وواجهة عربي وإنجليزي.</li>
        </ul>
        <div class="card-foot">
          <a class="link-arrow" href="pvm.html">اعرف أكتر عن PVM ${arrow}</a>
        </div>
      </article>
      <article class="card reveal">
        <span class="card-accent card-accent--lina"></span>
        <div class="card-top">
          <span class="dual-logo"><img class="logo-main" src="assets/brand/lina-logo.svg" alt="Lina — Wedding List" width="240" height="40"><img class="logo-ink" src="assets/brand/lina-logo-ink.svg" alt="" aria-hidden="true" width="240" height="40"></span>
          <span class="badge">للأفراد · مجاني</span>
        </div>
        <h3>قايمة تجهيز الجواز على الموبايل</h3>
        <p>البنود والميزانية والذهب والضمانات في قايمة واحدة، وورقة منقولات تطلع من بياناتكم الحقيقية. بيتثبت على الشاشة الرئيسية ويشتغل من غير نت.</p>
        <ul class="flist">
          <li>بنود جاهزة لكل قسم، وميزانية تتحدث لوحدها مع كل بند، ومسؤول لكل بند.</li>
          <li>الذهب بالوزن والعيار، والضمانات بصور وتنبيهات قبل ما تنتهي.</li>
          <li>قايمة منقولات PDF، وربط حساب شريكك بكود، ودليل تجار حسب محافظتك.</li>
        </ul>
        <div class="card-foot">
          <a class="link-arrow" href="lina.html">اعرف أكتر عن Lina ${arrow}</a>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">02 — طريقة العمل</p>
      <h2>أربع قواعد ثابتة في كل شاشة وكل رقم</h2>
    </div>
    <ol class="nlist reveal">
      <li>
        <span class="n">01</span>
        <div><h3>نبدأ من القرار</h3><p>قبل الشاشة، بنحدد السؤال اللي محتاج إجابة: مين بياخد القرار، وإيه الرقم اللي بيبني عليه، وإيه اللي بيتغير لو الرقم غلط.</p></div>
      </li>
      <li>
        <span class="n">02</span>
        <div><h3>الأرقام المعتمدة فقط</h3><p>أي رقم يمر على مراجعة واعتماد قبل ما يدخل تقرير. السجل بيحتفظ بمين أدخل، ومين راجع، ومين اعتمد، وإمتى.</p></div>
      </li>
      <li>
        <span class="n">03</span>
        <div><h3>العربي مش ترجمة</h3><p>الواجهة مكتوبة عربي من اليمين لليسار من الأول، والأرقام والتعريفات موحدة، والإنجليزية موجودة عند الحاجة بنفس الأرقام.</p></div>
      </li>
      <li>
        <span class="n">04</span>
        <div><h3>بدون تعقيد</h3><p>البرنامج يفتح من المتصفح، ويتثبت على الشاشة الرئيسية، وما يحتاج تدريب طويل ولا أجهزة خاصة.</p></div>
      </li>
    </ol>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">03 — من داخل المنتجات</p>
      <h2>شاشات حقيقية، مش رسومات</h2>
      <p class="lede">لقطات من نفس البيئة اللي هتفتحها بنفسك: مؤسسة تجريبية اسمها «الواحة للتجارة» بـ18 فرعًا، وتطبيق Lina على موبايل.</p>
    </div>
    <div class="shots">
      <div class="shot reveal">
        ${frame({
          src: "assets/img/pvm-early-warning.png",
          alt: "شاشة الإنذار المبكر في PVM: تنبيهات مرتبة بالمحافظة مع السبب والخطوة المقترحة",
          url: "bsvi-demo · الإنذار المبكر",
          caption: `<b>PVM</b><span>الإنذار المبكر: كل تنبيه بالسبب والخطوة المقترحة، قبل ما الانحراف يتحول إلى خسارة.</span>`,
        })}
      </div>
      <div class="shot reveal">
        ${frame({
          src: "assets/img/lina-app-home.png",
          alt: "الشاشة الرئيسية في تطبيق Lina: الميزانية وإجمالي القايمة والبنود مقسومة على الأقسام",
          url: "lina-qaema · الرئيسية",
          caption: `<b>Lina</b><span>الرئيسية داخل التطبيق: الميزانية، وفاضل منها، والبنود مقسومة على الأقسام.</span>`,
        })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="align-items:start;gap:clamp(24px,4vw,56px)">
      <div class="reveal">
        <p class="eyebrow">04 — الشركة</p>
        <h2 style="margin-top:16px">شركة مستقلة تبني أدوات تُستخدم فعلًا</h2>
        <p class="lede" style="margin-top:18px">BSVI Technology تبني أنظمة إدارة وذكاء أعمال وبرامج يومية. المنهج مبني على إطار BSVI، وهو إطار منشور كبحث بيربط بين مؤشرات الأداء والربحية والقرار. PVM هو تطبيق الإطار على المؤسسات متعددة الفروع، وLina تطبيقه على قرار بسيط ومتكرر في كل بيت.</p>
        <div class="btn-row" style="margin-top:26px">
          <a class="btn btn-line" href="about.html">اقرأ عن الشركة والمنهج ${arrow}</a>
        </div>
      </div>
      <ul class="checks reveal">
        <li><span class="tick"></span><span>إطار BSVI منشور على Zenodo كمسودة بحثية، ولم يُراجع من النظراء بعد.</span></li>
        <li><span class="tick"></span><span>PVM بيئة تجريبية كاملة: 18 فرعًا في 9 محافظات.</span></li>
        <li><span class="tick"></span><span>Lina مجاني بالكامل، بدون إعلانات، ويشتغل أوفلاين.</span></li>
        <li><span class="tick"></span><span>الدعم من نفس الفريق اللي بيبني المنتج، على نفس الإيميل.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="cta-band">
  <div class="wrap cta-inner reveal">
    <p class="eyebrow eyebrow--plain">جرّب بنفسك</p>
    <h2>عايز تشوف المنتج على أرقامك؟</h2>
    <p>افتح البيئة التجريبية لـPVM وامشي على دورة كاملة: إدخال، مراجعة، اعتماد، وتقرير. أو جرّب Lina على موبايلك في دقيقة.</p>
    <div class="btn-row">
      <a class="btn btn-solid" href="https://bassem-moustafa-eg.github.io/bsvi-demo/" target="_blank" rel="noopener">افتح النسخة التجريبية ${arrow}</a>
      <a class="btn btn-line" href="https://lina-qaema.surge.sh/" target="_blank" rel="noopener">افتح Lina ${arrow}</a>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "ar",
    file: "index.html",
    navKey: "home",
    title: "BSVI Technology — أنظمة إدارة وذكاء أعمال",
    desc: "BSVI Technology تبني أنظمة إدارة وذكاء أعمال: PVM لذكاء الأعمال متعدد الفروع، وLina لتجهيز الجواز. عربي أولًا، ببيانات معتمدة وقرارات قابلة للتتبع.",
    jsonld: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"BSVI Technology","url":"https://bsvi-technology.surge.sh/","logo":"https://bsvi-technology.surge.sh/assets/brand/bsvi-logo.svg","email":"technologybsvi@gmail.com","description":"Management systems and business intelligence: PVM for multi-branch intelligence, Lina for wedding preparation.","sameAs":["https://doi.org/10.5281/zenodo.21322774"]}</script>`,
    body,
  });
}
