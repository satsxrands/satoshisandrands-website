"use client";
import { PageIntro } from "@/components/brand/PageIntro";
import { useState } from "react";
import Link from "next/link";
import { trackAction } from "@/lib/analytics";
const checks = [
  {id:"history",label:"Have you collected transaction records from every exchange and wallet?",action:"Download complete histories and reconcile transfers between your own wallets."},
  {id:"costs",label:"Can you substantiate acquisition costs, fees and ZAR values?",action:"Reconstruct valuations and costs with documentary evidence."},
  {id:"events",label:"Have you reviewed receipts and disposals for the correct assessment year?",action:"Separate rewards, sales, swaps and transfers; check the year of each event."},
  {id:"returns",label:"Have you checked whether your returns correctly disclose taxable activity?",action:"Review prior declarations with a practitioner if there are omissions or uncertainty."},
  {id:"details",label:"Are your tax-residence and identification details current with your providers?",action:"Check provider self-certification requests using their official channels."},
];
export default function CARFPage(){
  const [answers,setAnswers]=useState<Record<string,boolean>>({});
  const complete=Object.keys(answers).length===checks.length;
  const gaps=checks.filter(c=>answers[c.id]===false);
  return <main className="tool-page" style={{padding:40,maxWidth:800,width:"100%"}}>
    <PageIntro eyebrow="Tax tools / Record readiness"><h1 className="page-title">CARF & tax readiness checklist</h1>
    <p>Find gaps in your records and preparation. This checklist does not certify compliance, predict an audit or determine VDP eligibility.</p></PageIntro>
    <section className="info-card"><h2>What is happening now?</h2><p>Qualifying service providers began collecting reportable CARF information on 1 March 2026. Their first return is due to SARS by 31 May 2027; initial international exchange is scheduled for September 2027. Individual taxpayers continue using their ordinary tax returns. SARS also has other information-gathering powers.</p><a href="https://www.sars.gov.za/businesses-and-employers/third-party-data/crypto-asset-reporting-framework-carf/">Read the SARS CARF timeline →</a></section>
    {checks.map((c,i)=><fieldset key={c.id} className="info-card"><legend>{i+1}. {c.label}</legend><div style={{display:"flex",gap:12,flexWrap:"wrap"}}>{[true,false].map(value=><button key={String(value)} className="text-button" aria-pressed={answers[c.id]===value} onClick={()=>{if(Object.keys(answers).length===0)trackAction("tool_start","carf");const next={...answers,[c.id]:value};if(!complete&&Object.keys(next).length===checks.length)trackAction("tool_complete","carf");setAnswers(next);}}>{value?"Yes":"Not yet / unsure"}</button>)}</div></fieldset>)}
    {complete&&<section className="info-card" aria-live="polite"><h2>{gaps.length?`${gaps.length} preparation gaps to review`:"Checklist completed"}</h2>{gaps.length?<ul>{gaps.map(c=><li key={c.id}>{c.action}</li>)}</ul>:<p>Your answers indicate these preparation steps are covered. This is not a confirmation of the accuracy of your returns.</p>}<p>If you discover past omissions, ask a registered tax practitioner about the appropriate correction route. VDP relief is conditional; do not apply solely on the basis of this checklist.</p><Link href="/blog/voluntary-disclosure-programme-crypto-sars">Read about VDP preparation →</Link><p><Link href="/blog/declare-crypto-on-itr12">Prepare your ITR12 records →</Link></p><button className="text-button" onClick={()=>setAnswers({})}>Start again</button></section>}
  </main>;
}
