import Link from "next/link";
import type { Metadata } from "next";
import { InformationPage } from "@/components/InformationPage";

export const metadata: Metadata = {
  title: "Terms",
  description: "Satoshis & Rands: Terms of use.",
  openGraph: { url: "/terms", title: "Terms", images: [{ url: "/og-image.png", width: 1200, height: 630 }] },
  alternates: { canonical: "/terms" },
};

// Say only what the site does. Kit price, delivery date and refund terms live on /crypto-tax-kit.
export default function Page() {
  return (
    <InformationPage title="Terms">
      <p>
        Satoshis &amp; Rands is run by Tunelo (Pty) Ltd, registration 2026/298503/07, Cape Town, South Africa. By using
        this website you agree to these terms.
      </p>
      <h2>Education, not advice</h2>
      <p>
        Everything here is general education. It is not financial, investment, tax or legal advice, and nothing on this
        site tells you to buy or sell anything. Crypto prices can fall sharply. Speak to a registered tax practitioner
        or a licensed financial adviser about your own situation.
      </p>
      <h2>Tax tools</h2>
      <p>
        The tools give estimates from the figures you enter and do not file anything with SARS. You are responsible for
        your own return. How the tools work is on the <Link href="/methodology">methodology page</Link>.
      </p>
      <h2>Prices and news</h2>
      <p>
        Market prices and news come from other publishers and can be late or wrong. Check the source before you rely on
        them.
      </p>
      <h2>The SARS-ready crypto kit</h2>
      <p>
        The price, delivery date and refund terms are on the <Link href="/crypto-tax-kit">kit page</Link>. Payment is
        handled by Paystack. The kit is for your own use: please do not resell or republish it.
      </p>
      <h2>Using our content</h2>
      <p>
        You may share links and short quotes with credit to Satoshis &amp; Rands. Please do not copy whole articles,
        lessons or graphics without asking.
      </p>
      <h2>Our responsibility</h2>
      <p>
        We work to keep the site correct and available, but cannot promise that it always will be. As far as the law
        allows, we are not responsible for losses from decisions made using this site. Nothing in these terms takes away
        a right you have under the Consumer Protection Act or any other law. South African law applies.
      </p>
      <h2>Contact</h2>
      <p>
        Questions: <a href="mailto:hello@tunelo.co.za">hello@tunelo.co.za</a>. What we keep about you is on the{" "}
        <Link href="/privacy">privacy page</Link>. Updated 17 December 2026.
      </p>
    </InformationPage>
  );
}
