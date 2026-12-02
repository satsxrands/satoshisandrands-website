import { KIT } from "../../lib/kit.ts";
import { taxSources, type SourceReference } from "../sources.ts";

// One comparison guide for the "which crypto tax tool" questions.
//
// Competitor facts here were read from each vendor's own page on CHECKED_ON and
// are quoted as the vendor states them (currency included). Anything that
// could not be read that day is written generically. Re-check every line, and
// change CHECKED_ON, before editing a price or a support claim.

export const COMPARED_SLUG = "crypto-tax-tools-south-africa-compared";
export const CHECKED_ON = "2 December 2026";
const CHECKED_ISO = "2026-12-02";

export interface Faq { q: string; a: string }

const plain = (html: string) => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");

export const comparedFaqs: Faq[] = [
  {
    q: "Do I need crypto tax software in South Africa?",
    a: "Not always. With a handful of disposals on one exchange, an exchange export and a free estimator can be enough. With many exchanges, wallets, swaps or DeFi activity, import software saves time. A registered tax practitioner is the better route when your classification or past years are in doubt.",
  },
  {
    q: "Is there a free crypto tax calculator for South Africa?",
    a: `Yes. The <a href="/tax-tools/cgt">SatoshisAndRands CGT calculator</a> is free, needs no signup and runs in your browser. TaxTim also offers a free crypto tax calculator, and Kryptos says its reports are free up to 100 transactions per tax year. Free estimators work from figures you already have; they do not import your history.`,
  },
  {
    q: "Which tax year does the R50,000 annual exclusion apply to?",
    a: `The individual annual CGT exclusion is R50,000 for 2026/27 (${KIT.taxYearSpan}) and R40,000 for 2025/26, per the <a href="${taxSources.budget.url}">SARS Budget tax guide 2026/27</a>. Check the tax year of each disposal before you use a figure.`,
  },
];

const faqHtml = comparedFaqs.map((f) => `<h3>${f.q}</h3><p>${f.a}</p>`).join("");

const content = `<p>If you have only a few disposals on one exchange, a free estimator and your exchange export may be all you need. If you have many exchanges, wallets or swaps, import software saves time, and a registered tax practitioner is the right call when your situation is complicated. This page is general education, not tax advice.</p>
<p><strong>Last checked ${CHECKED_ON}</strong> on each vendor's own page. Prices are quoted in the currency the vendor states, so they are not directly comparable and may have changed since.</p>

<h2>How do the main options compare?</h2>
<div class="compare-wrap"><table class="compare-table">
<thead><tr><th>Option</th><th>What it does</th><th>Cost as stated</th><th>Good for</th><th>Not for</th></tr></thead>
<tbody>
<tr><td data-label="Option"><a href="/tax-tools/cgt">SatoshisAndRands CGT calculator</a></td><td data-label="What it does">Estimates additional tax on crypto disposals using SARS brackets for 2025/26 and 2026/27. You type in rand proceeds and costs. Runs in your browser.</td><td data-label="Cost as stated">Free, no signup</td><td data-label="Good for">A quick estimate when you already know your gains</td><td data-label="Not for">Importing transactions. It does not pick a base-cost method or decide trader versus investor.</td></tr>
<tr><td data-label="Option"><a href="https://www.taxtim.com/za/calculators/crypto-tax">TaxTim crypto calculator</a></td><td data-label="What it does">Estimates tax on a crypto disposal and compares capital and income treatment.</td><td data-label="Cost as stated">Page says "100% free", no sign-up</td><td data-label="Good for">A single-disposal estimate</td><td data-label="Not for">Importing a transaction history. TaxTim separately offers a booked crypto review call.</td></tr>
<tr><td data-label="Option"><a href="https://kryptos.io/south-africa">Kryptos</a></td><td data-label="What it does">Syncs wallets and exchanges and generates a South African crypto tax report.</td><td data-label="Cost as stated">Free up to 100 transactions per tax year; paid tiers from $39 per tax year (USD, <a href="https://kryptos.io/pricing">pricing page</a>)</td><td data-label="Good for">Larger histories across many wallets and chains</td><td data-label="Not for">A one-off estimate when you already know your gains</td></tr>
<tr><td data-label="Option"><a href="https://summ.com/pricing">Summ</a> (formerly Crypto Tax Calculator)</td><td data-label="What it does">Import-based reports with a South Africa guide.</td><td data-label="Cost as stated">Annual plans from $49 (USD), "Start for free"</td><td data-label="Good for">Larger histories and active traders</td><td data-label="Not for">A one-off estimate when you already know your gains</td></tr>
<tr><td data-label="Option"><a href="https://recap.io/en-ZA">Recap</a></td><td data-label="What it does">Import software with a South Africa page that mentions Luno and VALR sync, a free gains preview and PDF capital gains and income reports.</td><td data-label="Cost as stated">The main <a href="https://recap.io/pricing">pricing page</a> lists £119 to £219 per year (GBP). It does not state a rand price.</td><td data-label="Good for">Import and report generation</td><td data-label="Not for">A one-off estimate when you already know your gains</td></tr>
<tr><td data-label="Option"><a href="https://koinly.io/pricing/">Koinly</a></td><td data-label="What it does">Import-based crypto tax software. Its pricing page says it serves users in more than 140 countries and shows your gains free before you pay.</td><td data-label="Cost as stated">Free plan with a gains preview; tax reports from $49, $99 or $199 per tax year (USD), one-time payment, 7-day refund if no report was generated</td><td data-label="Good for">Larger histories across many exchanges and wallets</td><td data-label="Not for">A one-off estimate when you already know your gains</td></tr>
<tr><td data-label="Option">Spreadsheet</td><td data-label="What it does">Export your Luno or VALR history and work out each disposal yourself. The <a href="/crypto-tax-kit">SARS-ready crypto kit</a> includes a capital gains spreadsheet.</td><td data-label="Cost as stated">Free if you build it. Kit: R${KIT.preorderPrice} pre-order, R${KIT.launchPrice} after launch, delivered by ${KIT.deliveryDate}.</td><td data-label="Good for">A handful of trades</td><td data-label="Not for">Large histories</td></tr>
<tr><td data-label="Option">Registered tax practitioner</td><td data-label="What it does">Reviews your classification and return.</td><td data-label="Cost as stated">Varies by practitioner</td><td data-label="Good for">Possible trader treatment, DeFi, staking, undeclared past years, SARS letters</td><td data-label="Not for">Not applicable</td></tr>
</tbody></table></div>

<h2>Do I need crypto tax software at all?</h2>
<p>It depends on how many transactions you have and how complicated they are. Ask yourself four questions: how many exchanges and wallets did you use, did you swap one crypto for another, did you earn staking or other income, and are any past years undeclared. Mostly "no" points to a spreadsheet or estimator. Mostly "yes" points to import software or a practitioner.</p>

<h2>What does crypto tax software cost?</h2>
<p>Vendors price mostly per year or per tax year, in their own currency: Koinly, Kryptos and Summ in US dollars, Recap's main page in pounds. We checked these on ${CHECKED_ON} and link each vendor's own pricing page above. Convert at your own rate and confirm the current price before you buy.</p>

<h2>Where are the others better than us?</h2>
<p>Import software is better when you have a long history. Our calculator does not import transactions, does not connect to Luno or VALR, and does not choose a base-cost method. It is an estimator for figures you already have. Where we are different is that it is free, has no signup, and keeps your inputs in your browser.</p>

<h2>What does no tool decide for you?</h2>
<p>No tool decides whether your gains are capital or revenue in nature. That depends on your facts and intent. Read <a href="/blog/investor-vs-trader-sars">Investor vs Trader</a> and use the <a href="/tax-tools/classifier">classification discussion guide</a> to prepare questions, then take them to a practitioner.</p>

<h2>Which tax year are you in?</h2>
<p>2026/27 runs from ${KIT.taxYearSpan}. The individual annual exclusion is R50,000 for 2026/27 and R40,000 for 2025/26 (<a href="${taxSources.budget.url}">${taxSources.budget.title}</a>). The exclusion is applied once to your net annual gain, not to each sale.</p>

<h2>Which option fits my situation?</h2>
<h3>I sold bitcoin on Luno. What do I do first?</h3>
<p>Export your Luno transaction history, then work out proceeds, base cost and costs for each sale before using any tool. As an illustration only, a R120,000 sale of bitcoin with R80,000 base cost and R1,000 selling costs gives a R39,000 gain. If that were your only capital event in 2026/27, the R50,000 exclusion would be applied to it. Whether a sale is capital or revenue still depends on your facts, and a gain under the exclusion can still need to be declared. Try your own figures in the <a href="/tax-tools/cgt">calculator</a>.</p>
<h3>I am a freelancer paid in USDT. Which option fits?</h3>
<p>Payment for work received in crypto is generally treated as income, valued in rand when you receive it, and a later sale of that crypto is a separate event. Keep the date, amount and rand value of each payment. Many small payments across wallets make import software or a practitioner worth considering. Our <a href="/blog/crypto-staking-yield-tax-south-africa">staking and yield guide</a> explains why receipt and later sale are recorded separately.</p>
<h3>I trade on VALR every day. Which option fits?</h3>
<p>A high trading frequency is one factor SARS looks at, not a rule on its own. With a large number of trades, a spreadsheet is slow, so import software or a practitioner is usually the practical route. Start with <a href="/blog/investor-vs-trader-sars">Investor vs Trader</a> and keep a written record of how you trade.</p>

<h2>Common questions</h2>
${faqHtml}

<p><a href="/crypto-tax-kit">See the SARS-ready crypto kit</a> | <a href="/tax-tools">All free tax tools</a></p>
<p><em>Not financial or tax advice. Consult a registered tax practitioner.</em></p>`;

export const comparedArticle = {
  slug: COMPARED_SLUG,
  title: "Crypto Tax Tools for South Africa Compared: When a Free Calculator Is Enough",
  excerpt:
    "Free calculator, import software, spreadsheet or practitioner? A fair comparison for South African crypto holders, with vendor prices checked on 2 December 2026.",
  date: CHECKED_ISO,
  updatedAt: CHECKED_ISO,
  category: "Tax Basics",
  readTime: 5,
  content,
  sources: [taxSources.crypto, taxSources.budget] as SourceReference[],
  faqs: comparedFaqs.map((f) => ({ q: f.q, a: plain(f.a) })),
};
