import { KIT } from "../kit.ts";

const SITE = "https://satoshisandrands.com";

/** WebApplication JSON-LD for a free, in-browser tool page. */
export function webApplicationSchema(opts: { name: string; path: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: opts.name,
    url: `${SITE}${opts.path}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any (web browser)",
    inLanguage: "en-ZA",
    description: opts.description,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
    publisher: { "@type": "Organization", name: "SatoshisAndRands", url: SITE },
  };
}

/** Product JSON-LD for the kit. Price comes from kit.ts, the same source the page renders. */
export function kitProductSchema(opts: { preorderOpen: boolean }) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: KIT.name,
    url: `${SITE}/crypto-tax-kit`,
    description: `Step-by-step kit for declaring crypto on your ${KIT.taxYear} ITR12: walkthrough, trader or investor workbook, capital gains spreadsheet, undeclared past years guide and SARS letter replies. Education, not tax advice.`,
    brand: { "@type": "Brand", name: "SatoshisAndRands" },
    image: `${SITE}/og-image.png`,
    offers: {
      "@type": "Offer",
      url: `${SITE}/crypto-tax-kit`,
      price: String(KIT.preorderPrice),
      priceCurrency: "ZAR",
      ...(opts.preorderOpen ? { availability: "https://schema.org/PreOrder" } : {}),
      seller: { "@type": "Organization", name: KIT.seller },
    },
  };
}
