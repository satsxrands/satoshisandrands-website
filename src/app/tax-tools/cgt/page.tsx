"use client";
import { PageIntro } from "@/components/brand/PageIntro";
import { useState, useRef } from "react";
import Link from "next/link";
import { estimateTax, YEAR_RULES, type TaxYear, type AgeBand } from "@/lib/tax/estimate";
import { trackAction } from "@/lib/analytics";
const blank = () => ({ proceeds: "", baseCost: "", sellingCosts: "0" });
function money(n: number) { return n.toLocaleString("en-ZA", { style: "currency", currency: "ZAR" }); }
function valid(v: string) { return v.trim() !== "" && Number.isFinite(Number(v)) && Number(v) >= 0; }
export default function CGTPage() {
  const started=useRef(false);
  const [year, setYear] = useState<TaxYear>("2026/27");
  const [age, setAge] = useState<AgeBand>("under65");
  const [classification, setClassification] = useState<"investor" | "trader">("investor");
  const [rows, setRows] = useState([blank()]);
  const [otherIncome, setOtherIncome] = useState("");
  const [otherGains, setOtherGains] = useState("0");
  const [otherLosses, setOtherLosses] = useState("0");
  const [priorLoss, setPriorLoss] = useState("0");
  const [submitted, setSubmitted] = useState(false);
  const ready = valid(otherIncome) && rows.every(row => Object.values(row).every(valid)) && (classification === "trader" || [otherGains, otherLosses, priorLoss].every(valid));
  const result = submitted && ready ? estimateTax({ year, age, classification, otherIncome: Number(otherIncome), disposals: rows.map(row => ({proceeds:Number(row.proceeds),baseCost:Number(row.baseCost),sellingCosts:Number(row.sellingCosts)})), otherCapitalGains: classification === "investor" ? Number(otherGains) : 0, otherCapitalLosses: classification === "investor" ? Number(otherLosses) : 0, broughtForwardLoss: classification === "investor" ? Number(priorLoss) : 0 }) : null;
  function resetResult() { setSubmitted(false); }
  return <main className="tool-page" style={{padding:40,maxWidth:860,width:"100%"}}>
    <PageIntro eyebrow="Tax tools / Annual estimate"><h1 className="page-title">Crypto tax calculator</h1>
    <p>Estimate annual additional income tax on capital disposals or net trading profits. Financial inputs stay in this browser tab.</p></PageIntro>
    <section className="info-card" aria-labelledby="assumptions"><h2 id="assumptions">Before you calculate</h2><p>For South African resident individuals. Include all relevant annual capital disposals so the exclusion is used once. Enter substantiated ZAR proceeds and allowable costs; this tool does not choose a base-cost method or determine your classification.</p><p>The estimate uses progressive bands and age rebates. It excludes medical credits, retirement deductions, special exemptions, residency changes and complex DeFi. “Other taxable income” means income after relevant deductions and before the gains entered here. It does not calculate a PAYE balance or SARS assessment.</p><Link href="/methodology">How the estimate works and its sources →</Link></section>
    <form onSubmit={e=>{e.preventDefault();setSubmitted(true);if(ready)trackAction("tool_complete","cgt");}} onChange={()=>{resetResult();if(!started.current){started.current=true;trackAction("tool_start","cgt");}}}>
      <div className="form-grid">
        <label>Tax year<select value={year} onChange={e=>{setYear(e.target.value as TaxYear);resetResult();}}><option>2026/27</option><option>2025/26</option></select></label>
        <label>Age at the end of the tax year<select value={age} onChange={e=>setAge(e.target.value as AgeBand)}><option value="under65">Under 65</option><option value="65to74">65 to 74</option><option value="75plus">75 or older</option></select></label>
        <label>Tax treatment scenario<select value={classification} onChange={e=>{setClassification(e.target.value as "investor" | "trader");resetResult();}}><option value="investor">Capital disposals (investor)</option><option value="trader">Revenue profit (trader)</option></select></label>
        <label>Other taxable income for the year (ZAR)<input required type="number" min="0" step="any" value={otherIncome} onChange={e=>setOtherIncome(e.target.value)} placeholder="e.g. 400000" /></label>
      </div>
      <p><Link href="/tax-tools/classifier">Unsure about capital versus revenue treatment?</Link></p>
      <h2 style={{marginTop:24}}>{classification === "investor" ? "Capital disposals for the year" : "Trading activity for the year"}</h2>
      <p>Enter total proceeds and substantiated costs for each disposal, or annual totals. Include acquisition fees in base cost once; put allowable sale fees in selling costs.</p>
      {rows.map((row,i)=><fieldset className="info-card" key={i}><legend>{classification === "investor" ? "Disposal" : "Activity"} {i+1}</legend><div className="form-grid">{(["proceeds","baseCost","sellingCosts"] as const).map(key=><label key={key}>{({proceeds:"Proceeds (ZAR)",baseCost:"Base cost / trading acquisition cost (ZAR)",sellingCosts:"Allowable selling costs (ZAR)"})[key]}<input required min="0" step="any" type="number" value={row[key]} onChange={e=>setRows(old=>old.map((r,j)=>j===i?{...r,[key]:e.target.value}:r))}/></label>)}</div>{rows.length>1&&<button type="button" className="text-button" onClick={()=>{setRows(rows.filter((_,j)=>j!==i));resetResult();}}>Remove {classification === "investor" ? "disposal" : "activity"} {i+1}</button>}</fieldset>)}
      <button className="text-button" type="button" onClick={()=>{setRows([...rows,blank()]);resetResult();}}>Add another {classification === "investor" ? "disposal" : "activity"}</button>
      {classification === "investor" && <section className="info-card"><h2>Other capital amounts</h2><p>Exclude disposals already entered above. Include applicable non-crypto capital amounts too, after any relevant asset-specific exclusions. The annual exclusion is {money(YEAR_RULES[year].exclusion)} for {year}.</p><div className="form-grid">
        <label>Other current-year capital gains (ZAR)<input required type="number" min="0" step="any" value={otherGains} onChange={e=>setOtherGains(e.target.value)}/></label>
        <label>Other current-year capital losses (ZAR)<input required type="number" min="0" step="any" value={otherLosses} onChange={e=>setOtherLosses(e.target.value)}/></label>
        <label>Assessed capital loss brought forward (ZAR)<input required type="number" min="0" step="any" value={priorLoss} onChange={e=>setPriorLoss(e.target.value)}/></label>
      </div></section>}
      <button className="primary-button" type="submit">Calculate annual estimate</button>
      {submitted&&!ready&&<p role="alert">Complete every amount using a finite, non-negative number. Enter 0 where appropriate.</p>}
    </form>
    {result&&<section className="info-card" aria-live="polite" aria-labelledby="result-title"><h2 id="result-title">Annual estimate · {year}</h2><dl className="result-list">
      <dt>Entered disposal / trading net</dt><dd>{money(result.disposalNet)}</dd>
      {classification === "investor"&&<><dt>Annual capital net before exclusion</dt><dd>{money(result.annualCapitalNet)}</dd><dt>After annual exclusion</dt><dd>{money(result.afterExclusion)}</dd><dt>Assessed capital loss carried forward</dt><dd>{money(result.capitalLossCarryForward)}</dd></>}
      <dt>Amount added to taxable income</dt><dd>{money(result.addition)}</dd><dt>Income tax before entered amounts</dt><dd>{money(result.taxBefore)}</dd><dt>Income tax after entered amounts</dt><dd>{money(result.taxAfter)}</dd><dt>Estimated additional income tax</dt><dd><strong>{money(result.additionalTax)}</strong></dd>
    </dl><p>Estimate only. No financial amounts are sent to analytics. {classification === "trader"&&result.disposalNet<0?"A trading loss is shown without offsetting other income; assessed-loss and ring-fencing rules need separate advice.":"Check classification, costs and all annual totals before filing."}</p><Link href="/blog/declare-crypto-on-itr12">Prepare your ITR12 records →</Link><Link className="kit-cta-card" href="/crypto-tax-kit">Filing this yourself? The SARS-ready crypto kit walks you through the ITR12 step by step. <span>See the kit →</span></Link></section>}
  </main>;
}
