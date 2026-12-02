import { JsonLd } from "@/components/JsonLd";
import { webApplicationSchema } from "@/lib/seo/schema";
import { ToolArticleLinks } from "@/components/ToolArticleLinks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://satoshisandrands.com/tax-tools/carf" },
  title: "CARF Compliance Checker South Africa | SatoshisAndRands",
  description:
    "Review crypto records and tax preparation with a CARF readiness checklist. Understand the reporting dates and next steps.",
  openGraph: {
    url: "https://satoshisandrands.com/tax-tools/carf",
    title: "CARF Compliance Checker | South Africa",
    description:
      "A free checklist for crypto records, declarations and CARF preparation. Not a compliance certificate or audit prediction.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd id="tool-webapp-jsonld" data={webApplicationSchema({ name: "CARF Record Checklist", path: "/tax-tools/carf", description: "Free checklist to review crypto record readiness and CARF reporting dates for South Africans. Not an audit-risk predictor and not tax advice." })} />
      {children}
      <ToolArticleLinks toolPath="/tax-tools/carf" />
    </>
  );
}
