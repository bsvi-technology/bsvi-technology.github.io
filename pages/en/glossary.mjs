import { page, arrow } from "../../gen/shell.mjs";

const term = (en, def, formula = "") => `
      <h3>${en}</h3>
      <p>${def}</p>${formula ? `\n      <p class="note">${formula}</p>` : ""}`;

const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span><a href="resources.html">Resources</a><span class="sep">/</span><span>Glossary</span></nav>
    <h1>Microfinance metrics, in plain words and with the formula.</h1>
    <p class="lede">Every term here is one sentence you can repeat in a meeting, with the formula beside it where one exists. It is the same order we use internally: the definition first, the calculation second, and the opinion last, if it is needed at all.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="pill-row reveal" style="margin-bottom:clamp(28px,4vw,44px)">
      <a class="pill" href="#portfolio">Portfolio and lending</a>
      <a class="pill" href="#quality">Quality and collections</a>
      <a class="pill" href="#profit">Profit and efficiency</a>
      <a class="pill" href="#branches">Branches and people</a>
    </div>

    <div class="prose reveal" id="portfolio">
      <h2>Portfolio and lending</h2>
${term("Gross portfolio", "The total outstanding balance of loans with clients at the end of the period, before any provisions. Most other metrics are calculated against this number.")}
${term("Net portfolio", "Gross portfolio minus the provisions held against doubtful loans. It tells you what the portfolio is worth if you lose what you expect to lose.", "Net portfolio = gross portfolio − provisions")}
${term("Active clients", "Every client with an open loan balance at month end. A client who repaid in full and has not renewed is out of the count; if they come back, they enter it again.")}
${term("Disbursement", "The value of loans actually paid out in the period, by count and by amount. Not applications, not approvals: money that left the door.")}
${term("Average loan size", "Disbursement value divided by the number of loans disbursed. If it falls while the portfolio is flat, you are writing more, smaller loans.", "Average loan size = disbursement value ÷ loans disbursed")}
${term("Loan cycle", "The number of the loan in the client's life: first, second, third. It changes pricing and limits, and it tells you whether the client is growing or circling.")}
${term("Grace period", "The time after disbursement before the first instalment falls due. It moves your cash flow and your first overdue date, so it belongs in the contract and in the forecast.")}
${term("Overdue balance", "The part of instalments whose due date has passed and that remains unpaid. Unlike PAR it is measured on the overdue instalment, not on the whole loan balance.")}
    </div>

    <div class="prose reveal" id="quality" style="margin-top:clamp(34px,5vw,56px)">
      <h2>Quality and collections</h2>
${term("PAR>30", "The share of the portfolio with an instalment more than 30 days late. It is measured on the full loan balance, not the instalment: a client who stops paying puts the whole loan at risk, not one instalment.", "PAR>30 = balance of loans over 30 days late ÷ gross portfolio × 100")}
${term("PAR>90", "The same measure at 90 days. This is the number that talks to provisions and write-offs, because it is the closest to a real loss estimate.")}
${term("Collection rate", "What you actually collected against what fell due in the same period. It measures collection, not portfolio quality: 100% does not mean there are no old arrears.", "Collection rate = collected in period ÷ due in period × 100")}
${term("Write-off", "Removing a loan from the portfolio once collection is exhausted and the removal is approved. A write-off is not a waiver of the legal claim; it is an accounting entry with an approval.")}
${term("Write-off ratio", "The value written off in the period over the average portfolio. If it rises year after year, the problem is in origination, not in collections.", "Write-off ratio = write-offs ÷ average portfolio × 100")}
${term("Provision coverage", "Provisions held divided by the overdue balance. Below 100% means part of the expected loss is not yet covered.", "Provision coverage = provisions ÷ overdue balance × 100")}
    </div>

    <div class="prose reveal" id="profit" style="margin-top:clamp(34px,5vw,56px)">
      <h2>Profit and efficiency</h2>
${term("Portfolio yield", "Interest and fee income divided by the average gross portfolio. It measures the price you actually lend at, not the price on the sheet.", "Yield = interest and fee income ÷ average portfolio × 100")}
${term("Cost of funds", "The interest and charges you pay on the money you lend, over the average balance of that money. If yield minus this does not cover costs, growth loses money.")}
${term("Operating expense ratio", "Operating expenses over the average portfolio. It tells you what each pound in the portfolio costs to run.", "OER = operating expenses ÷ average portfolio × 100")}
${term("Cost per loan", "Operating expenses divided by active loans. It matters in microfinance because loans are small and numerous, so fixed cost eats the margin.", "Cost per loan = operating expenses ÷ active loans")}
${term("Cost-to-income", "Operating expenses over total income. The lower it goes, the more of each pound of income stays.")}
    </div>

    <div class="prose reveal" id="branches" style="margin-top:clamp(34px,5vw,56px)">
      <h2>Branches and people</h2>
${term("Branch productivity", "A branch's portfolio, client count and loan count compared with other branches on the same basis and in the same period. A comparison on different bases produces an insult or a favour, not information.")}
${term("Clients per loan officer", "Active clients divided by loan officers in the branch. Very high means either a strong team or slipping follow-up.")}
${term("Client retention", "The share of eligible clients who took a new loan in the period. It is cheaper than acquisition and a truer signal that the service is acceptable.", "Retention = renewed clients ÷ clients eligible to renew × 100")}
    </div>

    <div class="note reveal" style="margin-top:clamp(30px,4vw,46px)">
      These definitions are written for daily use and are not a substitute for your regulator's definition or your own policy. Where your definition differs, that difference is the first thing to settle before any report.
    </div>

    <div class="btn-row reveal" style="margin-top:clamp(26px,4vw,40px)">
      <a class="btn btn-solid" href="request.html">See PVM on your numbers ${arrow}</a>
      <a class="btn btn-line" href="resources.html">All resources ${arrow}</a>
    </div>
  </div>
</section>
`;

export default function () {
  return page({
    lang: "en",
    file: "glossary.html",
    navKey: "resources",
    title: "Microfinance metrics glossary | BSVI Technology",
    desc: "Plain definitions for microfinance metrics: portfolio, PAR, collections, write-offs, yield, cost per loan and branch productivity, with the formula for each.",
    body,
  });
}
