import { page, arrow } from "../../gen/shell.mjs";

const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumb" aria-label="مسار الصفحة"><a href="index.html">الرئيسية</a><span class="sep">/</span><span>الموارد</span></nav>
    <h1>اللي بنعرفه، مكتوب ومتاح.</h1>
    <p class="lede">مفيش هنا كتب ولا ندوات. دي الحاجات اللي منشورة فعلًا: شرح مصطلحات المؤشرات، بيئة تجريبية مفتوحة، ورقة البحث اللي اتبنى عليها المنهج، وسياسة الخصوصية. كل حاجة ليها لينك شغال، ومفيش حاجة مكتوب عليها «قريبًا».</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2">
      <article class="card reveal">
        <p class="eyebrow eyebrow--plain">مصطلحات</p>
        <h3>مصطلحات مؤشرات التمويل الأصغر</h3>
        <p>اثنين وعشرين مصطلح من اللي بتظهر في تقارير المحفظة والتحصيل والربحية، كل واحد بتعريف بجملة والمعادلة بتاعته. مكتوبة بالعامية لأنها للحساب اليومي مش للعرض.</p>
        <div class="card-foot"><a class="link-arrow" href="glossary.html">افتح المصطلحات ${arrow}</a></div>
      </article>
      <article class="card reveal">
        <p class="eyebrow eyebrow--plain">تجربة</p>
        <h3>بيئة PVM التجريبية</h3>
        <p>مؤسسة عرض بـ18 فرعًا وبيانات وهمية، تفتحها من غير حساب. أحسن طريقة للحكم على المنتج إنك تشوفه شغال قبل أي اجتماع.</p>
        <div class="card-foot"><a class="link-arrow ext" href="https://bassem-moustafa-eg.github.io/bsvi-demo/" target="_blank" rel="noopener">افتح البيئة التجريبية ${arrow}</a></div>
      </article>
      <article class="card reveal">
        <p class="eyebrow eyebrow--plain">بحث</p>
        <h3>إطار BSVI على Zenodo</h3>
        <p>الورقة اللي اتبنى عليها المنهج: ربط مؤشرات الأداء بالربحية الحقيقية بالقرار. مسودة بحثية، ولم تُراجع من النظراء بعد — وده مكتوب على الصفحة نفسها.</p>
        <div class="card-foot"><a class="link-arrow ext" href="https://doi.org/10.5281/zenodo.21322774" target="_blank" rel="noopener">اقرا الورقة ${arrow}</a></div>
      </article>
      <article class="card reveal">
        <p class="eyebrow eyebrow--plain">خصوصية</p>
        <h3>سياسة الخصوصية والأمان</h3>
        <p>إيه اللي بيتجمع من الموقع وليه، ومين بيشوفه، وقد إيه بيتحفظ. وجنبها صفحة الأمان اللي بتقول الضوابط المتطبقة واللي مش متطبق.</p>
        <div class="card-foot"><a class="link-arrow" href="privacy.html">سياسة الخصوصية ${arrow}</a> <a class="link-arrow" href="security.html">الأمان والثقة ${arrow}</a></div>
      </article>
    </div>
  </div>
</section>

<section class="section band-paper">
  <div class="wrap">
    <div class="grid g2" style="gap:clamp(24px,4vw,60px);align-items:center">
      <div class="reveal">
        <p class="eyebrow">ليه نشرنا المصطلحات</p>
        <h2 style="margin-top:14px">لأن أغلب مشاكل التقارير مش في الحساب.</h2>
        <p class="lede" style="margin-top:16px">لما فرعين بيحسبوا PAR بطريقتين، الرقم اللي بيوصل للإدارة بيبقى صح في كل فرع ومختلف في المجموع. التعريف المكتوب بيحل الخلاف ده قبل ما يبدأ، وبيخلي المراجعة ممكنة.</p>
      </div>
      <div class="aside-card reveal">
        <h2>عندك مصطلح مش هنا؟</h2>
        <p>ابعتلنا المصطلح وطريقة حسابك له، وهنضيفه للمصطلحات أو نقولك إحنا بنحسبه إزاي.</p>
        <div class="btn-row" style="margin-top:10px">
          <a class="btn btn-solid" href="contact.html">ابعت المصطلح ${arrow}</a>
        </div>
      </div>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "ar",
    file: "resources.html",
    navKey: "resources",
    title: "الموارد | BSVI Technology",
    desc: "مصطلحات مؤشرات التمويل الأصغر بالمعادلات، بيئة PVM التجريبية، ورقة إطار BSVI، وسياسة الخصوصية. كلها منشورة ولينكاتها شغالة.",
    body,
  });
}
