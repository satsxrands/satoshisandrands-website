import { JsonLd } from "@/components/JsonLd";
import { webApplicationSchema } from "@/lib/seo/schema";
import { ToolArticleLinks } from "@/components/ToolArticleLinks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://satoshisandrands.com/tax-tools/cgt" },
  title: "Crypto CGT Calculator South Africa | SatoshisAndRands",
  description:
    "Estimate annual additional tax for South African crypto activity. Choose 2025/26 or 2026/27, aggregate disposals, fees and capital losses, and apply age rebates.",
  openGraph: {
    url: "https://satoshisandrands.com/tax-tools/cgt",
    title: "Crypto CGT Calculator South Africa",
    description:
      "Free South African annual crypto tax estimate with year selection, progressive brackets and capital-loss inputs.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd id="tool-webapp-jsonld" data={webApplicationSchema({ name: "Crypto CGT Calculator South Africa", path: "/tax-tools/cgt", description: "Free estimator for additional tax on crypto disposals using SARS 2025/26 and 2026/27 brackets. Runs in your browser, no signup. Educational estimate, not tax advice." })} />
      {children}
      <ToolArticleLinks toolPath="/tax-tools/cgt" />
    </>
  );
}
