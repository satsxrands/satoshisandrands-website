"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { estimateTax, YEAR_RULES } from "@/lib/tax/estimate";
import { trackAction } from "@/lib/analytics";

const digits = (v: string) => v.replace(/\D/g, "").slice(0, 10);
const rands = (n: number) => Math.round(n).toLocaleString("en-ZA").replace(/\s/g, " ");

// Same engine as /tax-tools/cgt: the home calculator is the real estimate for the
// capital disposal case, with the other capital amounts left at zero.
export function HeroCalculator() {
  const started = useRef(false);
  const [sold, setSold] = useState("150000");
  const [paid, setPaid] = useState("50000");
  const [income, setIncome] = useState("400000");
  const result = estimateTax({
    year: "2026/27", age: "under65", classification: "investor",
    disposals: [{ proceeds: Number(sold || 0), baseCost: Number(paid || 0), sellingCosts: 0 }],
    otherIncome: Number(income || 0), otherCapitalGains: 0, otherCapitalLosses: 0, broughtForwardLoss: 0,
  });
  const field = (id: string, label: string, value: string, set: (v: string) => void) => (
    <div className="hv2-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id} type="text" inputMode="numeric" autoComplete="off" value={value}
        onChange={(e) => {
          if (!started.current) { started.current = true; trackAction("tool_start", "cgt"); }
          set(digits(e.target.value));
        }}
      />
    </div>
  );
  return (
    <section className="hv2-calc" aria-labelledby="hv2-calc-title">
      <h2 id="hv2-calc-title">Quick CGT estimate, 2026/27</h2>
      {field("hv2-sold", "Sold for (ZAR)", sold, setSold)}
      {field("hv2-paid", "You paid (ZAR)", paid, setPaid)}
      {field("hv2-income", "Other taxable income (ZAR)", income, setIncome)}
      <div className="hv2-result" aria-live="polite">
        <span className="hv2-result-label">Estimated extra tax</span>
        <b className="hv2-hero-number"><i>R</i>{rands(result.additionalTax)}</b>
      </div>
      <dl className="hv2-secondary">
        <div><dt>Gain after the {`R${rands(YEAR_RULES["2026/27"].exclusion)}`} exclusion</dt><dd><i>R</i>{rands(Math.max(0, result.afterExclusion))}</dd></div>
        <div><dt>Added to your income</dt><dd><i>R</i>{rands(result.addition)}</dd></div>
      </dl>
      <p className="hv2-note">Example figures. Replace them with yours. Capital disposals, under 65, no other capital amounts. Stays in your browser.</p>
      <Link className="hv2-btn" href="/tax-tools/cgt">Open the full calculator</Link>
    </section>
  );
}
