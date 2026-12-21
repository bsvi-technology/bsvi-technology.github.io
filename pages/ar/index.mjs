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
    <div class="hero-stack reveal">
      ${frame({
        src: "assets/img/pvm-overview.png",
        alt: "لوحة المؤسسة في PVM: صحة الفروع وأهم الملاحظات والمؤشر المركب",
        url: "bsvi-demo · لوحة المؤسسة", eager: true,
        caption: `<b>PVM</b><span>لوحة المؤسسة في البيئة التجريبية — 18 فرعًا، وكل البيانات افتراضية.</span>`,
      })}
      <figure class="hero-phone">
        <img src="assets/img/lina-mobile.png" alt="تطبيق Lina على الموبايل: الميزانية والبنود" width="420" height="860" loading="lazy" decoding="async">
      </figure>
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

    <div class="split reveal">
      <div class="split-copy">
        <p class="eyebrow eyebrow--plain">للمؤسسات · PVM</p>
        <h3>أرقام الفروع في سجل واحد</h3>
        <p>ذكاء أعمال للمؤسسات اللي بتدير أكتر من فرع: بتجمع إدخالات الفروع، بتمررها على مراجعة واعتماد بمستويين، وبتطلع منها مؤشرات وتقارير تقدر تبني عليها قرار.</p>
        <div class="split-tags">
          <span class="pill">صحة فرع</span>
          <span class="pill">إنذار مبكر</span>
          <span class="pill">مراجعة واعتماد</span>
          <span class="pill">تقارير PDF عربية</span>
        </div>
        <div class="btn-row" style="margin-top:20px">
          <a class="btn btn-solid" href="pvm.html">اعرف أكتر عن PVM ${arrow}</a>
          <a class="btn btn-line" href="https://bassem-moustafa-eg.github.io/bsvi-demo/" target="_blank" rel="noopener">افتح البيئة التجريبية ${arrow}</a>
        </div>
      </div>
      <div class="split-media">
        ${frame({
          src: "assets/img/pvm-manager-brief.png",
          alt: "ملخص المدير في PVM: أهم الأرقام والانحرافات في شاشة واحدة",
          url: "bsvi-demo · ملخص المدير", eager: true,
        })}
      </div>
    </div>

    <div class="split split--flip reveal">
      <div class="split-copy">
        <p class="eyebrow eyebrow--plain">للأفراد · Lina</p>
        <h3>قايمة تجهيز الجواز على الموبايل</h3>
        <p>البنود والميزانية والذهب والضمانات في قايمة واحدة، وورقة منقولات تطلع من بياناتكم الحقيقية. بيتثبت على الشاشة الرئيسية ويشتغل من غير نت.</p>
        <div class="split-tags">
          <span class="pill">ميزانية تتحدث لوحدها</span>
          <span class="pill">ذهب بالوزن والعيار</span>
          <span class="pill">قايمة منقولات PDF</span>
          <span class="pill">مجاني</span>
        </div>
        <div class="btn-row" style="margin-top:20px">
          <a class="btn btn-solid" href="lina.html">اعرف أكتر عن Lina ${arrow}</a>
          <a class="btn btn-line" href="https://lina-qaema.surge.sh/" target="_blank" rel="noopener">افتح Lina ${arrow}</a>
        </div>
      </div>
      <div class="split-media">
        ${frame({
          src: "assets/img/lina-app-home.png",
          alt: "الشاشة الرئيسية في تطبيق Lina: الميزانية وإجمالي القايمة والبنود مقسومة على الأقسام",
          url: "lina-qaema · الرئيسية", eager: true,
        })}
      </div>
    </div>
  </div>
</section>

<section class="section sector-band">
  <div class="wrap sector-inner">
    <div class="reveal">
      <p class="eyebrow">02 — القطاع</p>
      <h2 style="margin-top:14px">قطاع واحد بنشتغل فيه بجد.</h2>
      <p class="lede" style="margin-top:16px">التمويل الأصغر والمؤسسات المالية غير المصرفية. ده القطاع اللي عندنا فيه تعريفات مؤشرات جاهزة وتجربة تشغيل، والباقي بنقول عنه قيد البحث.</p>
      <div class="btn-row" style="margin-top:24px">
        <a class="btn btn-line" href="industries.html">القطاعات والخبرة ${arrow}</a>
      </div>
    </div>
    <ul class="sector-list reveal">
      <li><span class="dot"></span><span><b>المحفظة والتحصيل:</b> متأخرات وPAR ومعدل تحصيل بتعريف واحد على مستوى المؤسسة.</span></li>
      <li><span class="dot"></span><span><b>الفروع والإنتاجية:</b> محفظة الفرع وعملاؤه مقارنة بفروع تانية على نفس الأساس.</span></li>
      <li><span class="dot"></span><span><b>الرقابة والاعتماد:</b> إدخال ومراجعة واعتماد بسجل بيقول مين عمل إيه وإمتى.</span></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="trust-head reveal">
      <div>
        <p class="eyebrow">03 — الأمان</p>
        <h2 style="margin-top:12px">بنقول اللي متطبق، ونسكت عن اللي مش متطبق.</h2>
      </div>
      <a class="link-arrow" href="security.html">صفحة الأمان والثقة ${arrow}</a>
    </div>
    <div class="trust-strip reveal">
      <div class="trust-item"><b>HTTPS على كل صفحة</b><span>ولا طلب واحد بيرجع لـHTTP. مفيش تحليلات ولا سكربتات خارجية.</span></div>
      <div class="trust-item"><b>رسائلك مش مقروءة لزائر</b><span>مفتاح الموقع بيسمح بالإضافة بس، والقراءة المباشرة بترجع 401.</span></div>
      <div class="trust-item"><b>تحقق على السيرفر</b><span>تسع قيود على المدخلات وحد للإرسال، مش تحقق في المتصفح بس.</span></div>
      <div class="trust-item"><b>موافقة قبل الإرسال</b><span>مفيش رسالة بتتبعت من غير موافقة، وسياسة الخصوصية مكتوبة ومربوطة.</span></div>
    </div>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">04 — طريقة العمل</p>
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
    jsonld: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"BSVI Technology","url":"https://bassem-moustafa-eg.github.io/bsvi-site/","logo":"https://bassem-moustafa-eg.github.io/bsvi-site/assets/brand/bsvi-logo.svg","email":"technologybsvi@gmail.com","description":"Management systems and business intelligence: PVM for multi-branch intelligence, Lina for wedding preparation.","sameAs":["https://doi.org/10.5281/zenodo.21322774"]}</script>`,
    body,
  });
}
