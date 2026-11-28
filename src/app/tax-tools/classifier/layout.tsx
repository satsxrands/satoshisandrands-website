import { ToolArticleLinks } from "@/components/ToolArticleLinks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://satoshisandrands.com/tax-tools/classifier" },
  title: "Crypto Trader vs Investor Classifier — SatoshisAndRands",
  description:
    "Are you a crypto trader or investor under SARS rules? Explore capital versus revenue indicators through five questions. Educational guidance, not a SARS determination.",
  openGraph: {
    url: "https://satoshisandrands.com/tax-tools/classifier",
    title: "Crypto Trader vs Investor Classifier — South Africa",
    description:
      "Explore capital and revenue indicators for South African crypto activity. Five educational questions, not a binding tax classification.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolArticleLinks toolPath="/tax-tools/classifier" />
    </>
  );
}
