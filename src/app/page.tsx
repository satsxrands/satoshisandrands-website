import Link from "next/link";
import Image from "next/image";
import { HeroCalculator } from "@/components/home/HeroCalculator";
import { HomeTicker } from "@/components/home/HomeTicker";
import { KIT } from "@/lib/kit";

import type { Metadata } from "next";

// Title, description and OG are inherited from the root layout. The only
// thing the homepage lacked was a self-referential canonical: without one
// Google picks its own, and on a sibling property it picked a US cinema
// chain (see IH's /transnet-tenders, canonicalised to marcustheatres.com).
export const metadata: Metadata = {
  alternates: { canonical: "https://satoshisandrands.com/" },
};

type Row = { href: string; title: string; text: string; action: string };

const tools: Row[] = [
  { href: "/tax-tools/cgt", title: "CGT calculator", text: "Annual estimate on crypto disposals or trading profit, with SARS 2026/27 brackets.", action: "Open" },
  { href: "/tax-tools/classifier", title: "Trader or investor?", text: "Explore the factors SARS weighs between capital and revenue treatment.", action: "Open" },
  { href: "/tax-tools/carf", title: "CARF checker", text: "Review your crypto records and the CARF reporting dates.", action: "Open" },
  { href: "/market", title: "Live market data", text: "BTC/ZAR, ETH/ZAR and SOL, refreshed every 60 seconds.", action: "Open" },
  { href: "/news", title: "SA crypto news", text: "Source headlines for South African crypto holders, refreshed every 15 minutes.", action: "Read" },
];

const learn: Row[] = [
  { href: "/learn", title: "Education hub", text: "Crypto 101 and SARS guides, from beginner to advanced.", action: "Learn" },
  { href: "/blog", title: "Guides", text: "Plain-English articles on declaring crypto, records and tax years.", action: "Read" },
  { href: "/learn/ai-agent-payments", title: "Machines paying machines", text: "The old web error code that stablecoins switched on, with a live South African example.", action: "Read" },
  { href: "/series/coffee-x-crypto", title: "Coffee x Crypto", text: "Our short series on crypto basics, one idea per episode.", action: "Watch" },
];

const socials = [
  { href: "https://instagram.com/satoshisandrands", label: "Instagram" },
  { href: "https://x.com/satsandrands", label: "X" },
  { href: "https://www.tiktok.com/@satsxrands", label: "TikTok" },
  { href: "https://www.facebook.com/profile.php?id=61578408320588", label: "Facebook" },
];

function RuledList({ title, id, rows }: { title: string; id: string; rows: Row[] }) {
  return (
    <section className="hv2-sec" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul className="hv2-rows">
        {rows.map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="hv2-row">
              <b>{r.title}</b>
              <span className="hv2-row-text">{r.text}</span>
              <span className="hv2-row-act">{r.action} &rarr;</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <div className="hv2">
      <nav className="hv2-nav" aria-label="Main">
        <Link href="/" className="hv2-brand christmas-mark">
          <Image src="/satslogo.png" alt="" width={40} height={40} priority />
          <span>Satoshis &amp; Rands</span>
          <span className="christmas-icon" aria-hidden="true" title="Merry Xmas" />
        </Link>
        <div className="hv2-links">
          <Link href="/tax-tools">Tax tools</Link>
          <Link href="/learn">Learn</Link>
          <Link href="/blog">Guides</Link>
          <Link href="/market">Market</Link>
          <Link href="/news">News</Link>
          <Link href="/crypto-tax-kit">Crypto tax kit</Link>
        </div>
      </nav>

      <HomeTicker />

      <section className="hv2-hero">
        <div>
          <h1>Work out your crypto tax <em>in rands.</em></h1>
          <p className="hv2-lead">
            South Africa&apos;s crypto tax tools and education hub. Free calculators and plain-English guides built on SARS rules. Your numbers stay in your browser.
          </p>
        </div>
        <HeroCalculator />
      </section>

      <RuledList title="Free tools" id="hv2-tools" rows={tools} />
      <RuledList title="Learn" id="hv2-learn" rows={learn} />

      <section className="hv2-kit" aria-labelledby="hv2-kit-title">
        <div>
          <h2 id="hv2-kit-title">The SARS-ready crypto kit</h2>
          <p>Step-by-step ITR12 walkthrough and CGT spreadsheet. R{KIT.preorderPrice} pre-order, delivered by {KIT.deliveryDate}.</p>
        </div>
        <Link className="hv2-btn" href="/crypto-tax-kit">See the kit</Link>
      </section>

      <section className="hv2-follow" aria-label="Follow Satoshis and Rands">
        <span>Follow</span>
        {socials.map((s) => (
          <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
        ))}
      </section>
      <p className="hv2-disclaimer">Not financial or tax advice. Consult a registered tax practitioner. &copy; 2026 SatoshisAndRands</p>
    </div>
  );
}
