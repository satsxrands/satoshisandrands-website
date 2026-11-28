export type TaxYear = "2025/26" | "2026/27";
export type AgeBand = "under65" | "65to74" | "75plus";
export type Disposal = { proceeds: number; baseCost: number; sellingCosts: number };
export const YEAR_RULES = {
  "2025/26": { exclusion: 40000, thresholds: [237100, 370500, 512800, 673000, 857900, 1817000], rebates: [17235, 26679, 29824] },
  "2026/27": { exclusion: 50000, thresholds: [245100, 383100, 530200, 695800, 887000, 1878600], rebates: [17820, 27585, 30834] },
} as const;
const rates = [0.18, 0.26, 0.31, 0.36, 0.39, 0.41, 0.45];
function nonnegative(value: number) {
  if (!Number.isFinite(value) || value < 0) throw new RangeError("Amounts must be finite and non-negative.");
  return value;
}
export function normalTax(income: number, year: TaxYear, age: AgeBand) {
  nonnegative(income);
  const rules = YEAR_RULES[year];
  let remaining = income, previous = 0, tax = 0;
  for (let i = 0; i < rates.length; i++) {
    const ceiling = rules.thresholds[i] ?? Infinity;
    const portion = Math.min(remaining, ceiling - previous);
    tax += Math.max(0, portion) * rates[i];
    remaining -= portion;
    if (remaining <= 0) break;
    previous = ceiling;
  }
  const ageIndex = age === "under65" ? 0 : age === "65to74" ? 1 : 2;
  return Math.max(0, tax - rules.rebates[ageIndex]);
}
export function estimateTax(input: {
  year: TaxYear; age: AgeBand; classification: "investor" | "trader";
  disposals: Disposal[]; otherIncome: number; otherCapitalGains: number;
  otherCapitalLosses: number; broughtForwardLoss: number;
}) {
  const { year, age, classification } = input;
  [input.otherIncome, input.otherCapitalGains, input.otherCapitalLosses, input.broughtForwardLoss].forEach(nonnegative);
  const disposalNet = input.disposals.reduce((sum, d) => sum + nonnegative(d.proceeds) - nonnegative(d.baseCost) - nonnegative(d.sellingCosts), 0);
  const annualCapitalNet = disposalNet + input.otherCapitalGains - input.otherCapitalLosses;
  const exclusion = YEAR_RULES[year].exclusion;
  const afterExclusion = Math.sign(annualCapitalNet) * Math.max(0, Math.abs(annualCapitalNet) - exclusion);
  const netCapital = afterExclusion - input.broughtForwardLoss;
  const addition = classification === "investor" ? Math.max(0, netCapital) * 0.4 : Math.max(0, disposalNet);
  const taxBefore = normalTax(input.otherIncome, year, age);
  const taxAfter = normalTax(input.otherIncome + addition, year, age);
  return { disposalNet, annualCapitalNet, exclusion, afterExclusion, addition, taxBefore, taxAfter,
    additionalTax: Math.max(0, taxAfter - taxBefore),
    capitalLossCarryForward: classification === "investor" ? Math.max(0, -netCapital) : 0 };
}
