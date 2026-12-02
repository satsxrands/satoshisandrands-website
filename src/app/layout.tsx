import ChristmasTheme from '../components/ChristmasTheme';
import FestiveStrip from '@/components/FestiveStrip';
import type { Metadata } from "next";
import { Bebas_Neue, Space_Mono, Nunito, Inter } from "next/font/google";
import { PrivateAnalytics } from "@/components/PrivateAnalytics";
import MobileMenu from "@/components/MobileMenu";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { NdebeleStripe } from "@/components/brand/NdebeleStripe";
import "./globals.css";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://satoshisandrands.com/#organization",
  name: "SatoshisAndRands",
  alternateName: "Satoshis & Rands",
  url: "https://satoshisandrands.com",
  logo: "https://satoshisandrands.com/satslogo.png",
  description:
    "South Africa's crypto education and tax-tools platform. Free CGT calculator, trader/investor classifier, CARF record-readiness checklist.",
  areaServed: { "@type": "Country", name: "South Africa" },
  sameAs: [
    "https://instagram.com/satoshisandrands",
    "https://x.com/satsandrands",
    "https://www.tiktok.com/@satsxrands",
    "https://www.facebook.com/profile.php?id=61578408320588",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://satoshisandrands.com/#website",
  name: "SatoshisAndRands",
  url: "https://satoshisandrands.com",
  description: "Crypto tax tools and education for South Africans.",
  inLanguage: "en-ZA",
  publisher: { "@id": "https://satoshisandrands.com/#organization" },
};

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

const nunito = Nunito({
  weight: ["400", "600", "800", "900"],
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const inter = Inter({
  weight: ["500", "600", "800"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://satoshisandrands.com"),
  title: "Satoshis & Rands: Crypto Tax Tools for Mzansi",
  description:
    "Free crypto tax tools for South Africans. CGT Calculator, Trader/Investor Classifier, and CARF Record Checklist. No signup. Financial inputs stay in your browser.",
  verification: {
    // Third token added 2026-08-20 for seo-marketing-agent@tunelo-inbox, the
    // service account that already owns the RepoLens, GarageManager,
    // Industrial Hub and Tunelo properties. Until it is verified here, this
    // site is the only one in the portfolio with NO programmatic Search
    // Console access — no impressions, no query data, no index coverage. The
    // first two tokens belong to the human Google account and stay.
    google: [
      "rSTYP9L4akRvzOI6WUdvakZBDKsWgQzDoPubCvO1mAI",
      "O3a_kNCetXDok92Nv5rCnh9AenNI4fsewB8d_fDd5hU",
      "Nuu7aMQilo6-IYLDNvOw_aLcB13uBOh3YHZUUs4wDuY",
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "Satoshis & Rands: Crypto Tax Tools for Mzansi",
    description: "Free crypto tax tools for South African crypto holders. CGT Calculator, Trader Classifier, CARF Checker. No signup. Financial inputs stay in your browser.",
    siteName: "SatoshisAndRands",
    url: "https://satoshisandrands.com",
    type: "website",
    images: [{
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt: "Satoshis & Rands: Crypto in rands. Tax in plain English.",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Satoshis & Rands: Crypto Tax Tools for Mzansi",
    description: "Free crypto tax tools for South African crypto holders. No signup. Financial inputs stay in your browser.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${spaceMono.variable} ${nunito.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full">
        <ChristmasTheme />
        <FestiveStrip />
        <JsonLd id="organization-jsonld" data={organizationJsonLd} />
        <JsonLd id="website-jsonld" data={websiteJsonLd} />
        <NdebeleStripe height={14} />
        <MobileMenu />
        {children}
        <SiteFooter global />
        <NdebeleStripe height={14} />
        <PrivateAnalytics />
      </body>
    </html>
  );
}
