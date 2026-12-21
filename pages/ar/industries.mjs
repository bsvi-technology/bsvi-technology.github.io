import { page, arrow } from "../../gen/shell.mjs";

const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumb" aria-label="مسار الصفحة"><a href="index.html">الرئيسية</a><span class="sep">/</span><span>القطاعات</span></nav>
    <h1>قطاع واحد بنشتغل فيه بجد.</h1>
    <p class="lede">PVM متبني لمؤسسات ليها فروع كتير ورقابة على الأرقام. القطاع اللي عندنا فيه تعريفات مؤشرات جاهزة وتجربة تشغيل حقيقية هو التمويل الأصغر والمؤسسات المالية غير المصرفية. أي قطاع تاني بنقول عنه بصراحة إنه قيد البحث، ومفيش عندنا فيه عميل ولا تطبيق منشور.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">01 — القطاع المدعوم</p>
      <h2>التمويل الأصغر والمؤسسات المالية غير المصرفية</h2>
      <p class="lede" style="margin-top:14px">شركات التمويل الأصغر وشركات التمويل الاستهلاكي اللي بتشتغل بفروع هي اللي PVM اتبنى حواليها: محفظة، تحصيل، إنتاجية فرع، ورقابة داخلية، وتعريف واحد لكل مؤشر على مستوى المؤسسة.</p>
    </div>
    <div class="grid g2">
      <article class="card reveal">
        <h3>المحفظة والتحصيل</h3>
        <p>إجمالي المحفظة، المتأخرات، PAR بنوافذه الزمنية، معدل التحصيل، والشطب — كل رقم بتعريف مكتوب ومصدر معروف، ومش رقم بيتحسب في كل فرع بطريقة.</p>
      </article>
      <article class="card reveal">
        <h3>الفروع والإنتاجية</h3>
        <p>محفظة الفرع، عدد العملاء النشطين، عملاء لكل مسئول قرض، ومقارنة الفروع ببعضها على أساس واحد بدل ما كل مدير فرع يبعت أرقامه بشكل.</p>
      </article>
      <article class="card reveal">
        <h3>الرقابة والاعتماد</h3>
        <p>إدخال، مراجعة، واعتماد من مستويات مختلفة، وسجل بيقول مين أدخل ومين راجع ومين اعتمد وإمتى. الرقم ما يوصلش لصاحب القرار قبل ما يمر على الخطوات دي.</p>
      </article>
      <article class="card reveal">
        <h3>التقارير والاجتماعات</h3>
        <p>تقرير فرع وتقرير محفظة يخرجوا PDF عربي جاهز للاجتماع، مع إنذار مبكر للفرع اللي أرقامه بتتجه لبرّه قبل ما المشكلة تكبر.</p>
      </article>
    </div>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">02 — ليه القطاع ده</p>
      <h2>ثلاثة أسباب، كلها قابلة للتحقق</h2>
    </div>
    <ol class="nlist reveal">
      <li><span class="n">01</span><div><h3>الخبرة جاية من التشغيل</h3><p>اللي اتبنى عليه PVM اشتغل جوه مؤسسات تمويل أصغر مصرية: إدارة فرع، مراجعة داخلية ورقابة على الفروع، وقيادة فرق بيع وتحصيل. يعني المؤشرات مكتوبة من ناس شافت الفرع وهو بيتقفل الشهر.</p></div></li>
      <li><span class="n">02</span><div><h3>لغة المؤشرات هي لغة الرقابة</h3><p>التعريفات مكتوبة بالطريقة اللي بتتكلم بيها الإدارة المالية والرقابة، مش بلغة داشبورد أجنبي مترجم. ده اللي بيخلي الرقم قابل للمراجعة والدفاع عنه.</p></div></li>
      <li><span class="n">03</span><div><h3>بيئة تجريبية مفتوحة</h3><p>النسخة التجريبية فيها 18 فرعًا ببيانات وهمية لمؤسسة عرض. تفتحها من غير حساب، وتشوف الشكل والتدفق قبل أي كلام عن السعر.</p></div></li>
    </ol>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow">03 — قيد البحث</p>
      <h2>قطاعات بنفكر فيها، ومش بنقول إننا شغالين فيها</h2>
      <p class="lede" style="margin-top:14px">PVM فيه قوالب لأكتر من شكل منظمة، لكن القالب مش دليل خبرة. القطاعات دي قيد البحث: مفيش عندنا فيها عميل، ولا حالة منشورة، ولا ادعاء. لو مؤسستك في واحد منها هنقولك ده قبل العرض مش بعده.</p>
    </div>
    <div class="pill-row reveal">
      <span class="pill">سلاسل التجزئة — قيد البحث</span>
      <span class="pill">سلاسل المطاعم — قيد البحث</span>
      <span class="pill">الفنادق — قيد البحث</span>
      <span class="pill">الشحن والنقل — قيد البحث</span>
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="cta-band reveal">
      <div class="cta-inner">
        <div>
          <p class="eyebrow">04 — الخطوة اللي بعدها</p>
          <h2 style="margin-top:12px">لو مؤسستك في التمويل الأصغر، ابدأ من الأرقام.</h2>
          <p class="lede" style="margin-top:14px">ابعت لنا عدد الفروع وإيه اللي بتقيسه اليوم، وهنقولك بصراحة إذا كان PVM يناسبكم أو لأ.</p>
        </div>
        <div class="btn-row">
          <a class="btn btn-solid" href="request.html">طلب عرض للمؤسسة ${arrow}</a>
          <a class="btn btn-line" href="contact.html">تواصل معنا ${arrow}</a>
        </div>
      </div>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "ar",
    file: "industries.html",
    navKey: "industries",
    title: "القطاعات اللي بنشتغل فيها | BSVI Technology",
    desc: "القطاع اللي عندنا فيه تعريفات مؤشرات وتجربة تشغيل هو التمويل الأصغر والمؤسسات المالية غير المصرفية. باقي القطاعات قيد البحث ومفيش فيها عملاء.",
    body,
  });
}
