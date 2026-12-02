import { PageIntro } from "@/components/brand/PageIntro";
import { ToolArticleLinks } from "@/components/ToolArticleLinks";
import type { Metadata } from "next";
import Link from "next/link";
import { CgtIcon, ClassifierIcon, CarfIcon } from "@/components/TaxToolIcons";

export const metadata: Metadata = {
  alternates: { canonical: "https://satoshisandrands.com/tax-tools" },
  title: "Free Crypto Tax Tools for South Africa | SatoshisAndRands",
  description:
    "Three free crypto tax tools for South African crypto records and estimates: CGT Calculator, Trader vs Investor Classifier, and CARF Record Checklist. No signup. Financial inputs stay in your browser.",
  openGraph: {
    url: "https://satoshisandrands.com/tax-tools",
    title: "Free Crypto Tax Tools for South Africa",
    description: "CGT Calculator, Trader Classifier, and CARF Checker. Free, no signup. Financial inputs stay in your browser. Built for South African SARS rules.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

const tools = [
  {
    href: "/tax-tools/classifier",
    icon: <ClassifierIcon size={28} />,
    color: "var(--green)",
    title: "Trader Classifier",
    desc: "5-question quiz to explore capital and revenue indicators; not a SARS determination.",
    badge: "START HERE",
  },
  {
    href: "/tax-tools/cgt",
    icon: <CgtIcon size={28} />,
    color: "var(--gold)",
    title: "CGT Calculator",
    desc: "Calculate your capital gains tax on crypto using SARS 2026/27 brackets. Investor and trader paths.",
  },
  {
    href: "/tax-tools/carf",
    icon: <CarfIcon size={28} />,
    color: "var(--red)",
    title: "CARF Checker",
    desc: "Review your records and tax preparation. Understand the CARF reporting timeline.",
  },
];

export default function TaxToolsIndex() {
  return (
    <div className="tool-page" style={{ padding: "40px", maxWidth: 720, width: "100%" }}>
      <PageIntro eyebrow="Tax tools / Mzansi">
        <h1
          style={{
            fontFamily: "var(--font-bebas), sans-serif",
            fontSize: 36,
            color: "var(--white)",
            letterSpacing: "0.05em",
            lineHeight: 1,
            marginBottom: 6,
          }}
        >
          TAX TOOLS
        </h1>
        <p style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 14, fontWeight: 600, color: "var(--muted)" }}>
          Free tools for South African crypto holders. No signup. Financial inputs stay in your browser.
        </p>
      </PageIntro>

      <div style={{ display: "grid", gap: 16 }}>
        {tools.map((t) => (
          <Link
            className="brand-card brand-tool-card"
            key={t.href}
            href={t.href}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 20,
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderLeft: `3px solid ${t.color}`,
              borderRadius: 12,
              padding: "20px 24px",
              textDecoration: "none",
              ["--tool" as string]: t.color,
            } as React.CSSProperties}
          >
            <span style={{ flexShrink: 0, display: "flex" }}>{t.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <h3
                  style={{
                    fontFamily: "var(--font-bebas), sans-serif",
                    fontSize: 22,
                    letterSpacing: "0.05em",
                    color: "var(--white)",
                    lineHeight: 1,
                    margin: 0,
                  }}
                >
                  {t.title}
                </h3>
                {"badge" in t && t.badge && (
                  <span
                    style={{
                      fontFamily: "var(--font-nunito), sans-serif",
                      fontSize: 10,
                      fontWeight: 900,
                      color: "var(--green)",
                      background: "rgba(6, 214, 160, 0.12)",
                      border: "1px solid rgba(6, 214, 160, 0.25)",
                      borderRadius: 4,
                      padding: "3px 8px",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {"badge" in t ? t.badge : null}
                  </span>
                )}
              </div>
              <p style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 13, fontWeight: 600, color: "var(--muted)", lineHeight: 1.5, marginBottom: 10 }}>
                {t.desc}
              </p>
              <span style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 12, fontWeight: 900, color: t.color, letterSpacing: "0.04em" }}>
                Open tool →
              </span>
            </div>
          </Link>
        ))}
      </div>
      <Link className="kit-cta-card" href="/crypto-tax-kit">Filing your own ITR12 this year? The SARS-ready crypto kit takes you through it step by step. <span>See the kit →</span></Link>
      <Link className="kit-cta-card" href="/blog/crypto-tax-tools-south-africa-compared">Not sure whether a free calculator is enough? See how the free tools, import software, a spreadsheet and a practitioner compare. <span>Read the comparison →</span></Link>
      <ToolArticleLinks toolPath="/tax-tools" />
    </div>
  );
}

