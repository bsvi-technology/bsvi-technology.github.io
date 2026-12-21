import { page, arrow } from "../../gen/shell.mjs";

const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumb" aria-label="مسار الصفحة"><a href="index.html">الرئيسية</a><span class="sep">/</span><span>عن الشركة</span></nav>
    <h1>بنبني أنظمة قرار، مش شاشات بتعرض أرقام.</h1>
    <p class="lede">BSVI Technology شركة برمجيات تبني أنظمة إدارة وذكاء أعمال وبرامج يومية. شغلنا بيقوم على فكرة واحدة: الرقم لازم يكون معروف المصدر، ومفهوم قبل ما يتحوّل إلى قرار، ومحفوظ بعد القرار عشان أي حد يقدر يراجعه.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:clamp(26px,4.4vw,64px);align-items:start">
      <div class="reveal">
        <p class="eyebrow">01 — المنهج</p>
        <h2 style="margin-top:16px">إطار BSVI</h2>
        <p class="lede" style="margin-top:16px">إطار BSVI هو الأساس اللي بنبني عليه المنتجات. الإطار منشور كبحث على Zenodo، وبيحاول يربط بين ثلاثة أشياء بتفترق في معظم المؤسسات: مؤشرات الأداء، الربحية الحقيقية، والقرار اللي بيتاخد.</p>
        <p class="lede" style="margin-top:14px">من الإطار ده طلع قراران في التصميم: إن المؤشر لازم يكون له تعريف واحد على مستوى المؤسسة، وإن الرقم ما يوصلش لصاحب القرار قبل ما يمر على مراجعة واعتماد.</p>
        <div class="btn-row" style="margin-top:26px">
          <a class="btn btn-line" href="https://doi.org/10.5281/zenodo.21322774" target="_blank" rel="noopener">الورقة البحثية على Zenodo ${arrow}</a>
        </div>
      </div>
      <div class="aside-card reveal">
        <h2>عن الورقة</h2>
        <dl class="kv">
          <dt>العنوان</dt><dd>The BSVI Framework</dd>
          <dt>النشر</dt><dd>Zenodo — مسودة بحثية</dd>
          <dt>المراجعة</dt><dd>لم تُراجع من النظراء بعد</dd>
          <dt>DOI</dt><dd style="font-family:var(--mono);font-size:.82rem;direction:ltr">10.5281/zenodo.21322774</dd>
        </dl>
        <ul class="flist" style="margin-top:6px">
          <li><b>التطبيق الأول:</b> PVM، ذكاء أعمال للمؤسسات متعددة الفروع.</li>
          <li><b>التطبيق الثاني:</b> Lina، قايمة تجهيز الجواز للأفراد.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">02 — كيف نعمل</p>
      <h2>أربع قواعد بنلتزم بيها</h2>
    </div>
    <ol class="nlist reveal">
      <li><span class="n">01</span><div><h3>الاستخدام قبل الميزات</h3><p>بنشيل اللي مالوش استخدام، وبنخلي الشاشة الأساسية توصل لصاحبها في أقل عدد خطوات.</p></div></li>
      <li><span class="n">02</span><div><h3>العربي مش ترجمة</h3><p>الواجهة بتتكتب عربي من الأول، والأرقام والتعريفات موحدة في كل الشاشات.</p></div></li>
      <li><span class="n">03</span><div><h3>الخصوصية بالتصميم</h3><p>بيانات كل حساب معزولة، والوصول بيتمنح من صاحب الصلاحية، ومفيش بيع بيانات ولا إعلانات.</p></div></li>
      <li><span class="n">04</span><div><h3>كل خطوة مسجلة</h3><p>مين أدخل، ومين راجع، ومين اعتمد، وإمتى. السجل جزء من المنتج مش إضافة بعده.</p></div></li>
    </ol>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">03 — المنتجات</p>
      <h2>اللي بنقدمه دلوقتي</h2>
    </div>
    <div class="grid g2">
      <article class="card reveal">
        <span class="card-accent card-accent--pvm"></span>
        <div class="card-top"><span class="dual-logo"><img class="logo-main" src="assets/brand/pvm-logo.svg" alt="PVM — Business Intelligence" width="290" height="40"><img class="logo-ink" src="assets/brand/pvm-logo-ink.svg" alt="" aria-hidden="true" width="290" height="40"></span></div>
        <h3>ذكاء أعمال للمؤسسات متعددة الفروع</h3>
        <p>مؤشرات محكومة، مراجعة واعتماد، صحة فرع، إنذار مبكر، خطط عمل، وتقارير PDF عربية. بيئة تجريبية كاملة بـ18 فرعًا مفتوحة للعرض.</p>
        <div class="card-foot"><a class="link-arrow" href="products/pvm/">صفحة PVM ${arrow}</a></div>
      </article>
      <article class="card reveal">
        <span class="card-accent card-accent--lina"></span>
        <div class="card-top"><span class="dual-logo"><img class="logo-main" src="assets/brand/lina-logo.svg" alt="Lina — Wedding List" width="240" height="40"><img class="logo-ink" src="assets/brand/lina-logo-ink.svg" alt="" aria-hidden="true" width="240" height="40"></span></div>
        <h3>قايمة تجهيز الجواز للأفراد</h3>
        <p>بنود، ميزانية، ذهب، ضمانات، ومسؤول لكل بند، وقايمة منقولات PDF. مجاني، بدون إعلانات، ويشتغل أوفلاين على الموبايل.</p>
        <div class="card-foot"><a class="link-arrow" href="products/lina/">صفحة Lina ${arrow}</a></div>
      </article>
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="grid g2" style="gap:clamp(24px,4vw,60px);align-items:center">
      <div class="reveal">
        <p class="eyebrow">04 — تواصل</p>
        <h2 style="margin-top:14px">للاستفسارات والعروض</h2>
        <p class="lede" style="margin-top:16px">لأي سؤال عن PVM أو Lina، أو لطلب عرض لمؤسستك، ابعت على الإيميل وهنرد عليك من نفس الفريق اللي بيبني المنتج.</p>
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
    file: "about.html",
    navKey: "about",
    title: "عن الشركة والمنهج | BSVI Technology",
    desc: "BSVI Technology شركة برمجيات تبني أنظمة إدارة وذكاء أعمال. المنهج مبني على إطار BSVI المنشور على Zenodo، بأربع قواعد ثابتة في كل منتج.",
    body,
  });
}
