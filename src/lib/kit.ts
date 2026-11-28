// The SARS-ready crypto kit: one place for every fact the presale page,
// the sign-up email and the thank-you page state, so they cannot drift.

export const KIT = {
  name: "SARS-ready crypto kit",
  taxYear: "2026/27",
  taxYearSpan: "1 March 2026 to 28 February 2027",
  preorderPrice: 299,
  launchPrice: 499,
  deliveryDate: "15 February 2027",
  seller: "Tunelo (Pty) Ltd",
  sellerRegistration: "2026/298503/07",
  sellerCity: "Cape Town, South Africa",
  contactEmail: "hello@tunelo.co.za",
} as const;

export const KIT_CONTENTS = [
  {
    title: "ITR12 crypto walkthrough",
    body: "Screen-by-screen steps for declaring crypto disposals and income on eFiling for the 2026/27 tax year.",
  },
  {
    title: "Trader or investor workbook",
    body: "Work through the factors SARS weighs, and keep a written record of why you chose capital or revenue treatment.",
  },
  {
    title: "Capital gains spreadsheet",
    body: "Paste your Luno or VALR transaction export and get each disposal's proceeds, base cost and gain on a first-in, first-out basis, ready for your return.",
  },
  {
    title: "Undeclared past years guide",
    body: "How the Voluntary Disclosure Programme works, what it can waive, and when it no longer applies.",
  },
  {
    title: "SARS letter replies",
    body: "Templates for answering a SARS request for supporting documents about crypto, with the records to attach.",
  },
] as const;

const PAYSTACK_HOSTS = new Set(["paystack.com", "paystack.shop"]);

/**
 * The Paystack Payment Page link for the pre-order, or null when it is unset
 * or not a Paystack link. The page shows the pre-order button only when this
 * returns a URL, so a missing or mistyped value can never send a buyer elsewhere.
 */
export function preorderUrl(raw: string | undefined = process.env.NEXT_PUBLIC_KIT_PREORDER_URL): string | null {
  if (!raw) return null;
  try {
    const url = new URL(raw.trim());
    return url.protocol === "https:" && PAYSTACK_HOSTS.has(url.hostname) ? url.toString() : null;
  } catch {
    return null;
  }
}
