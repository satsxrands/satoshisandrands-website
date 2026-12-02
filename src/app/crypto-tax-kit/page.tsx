import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/brand/PageIntro";
import { KitSignupForm } from "@/components/KitSignupForm";
import { PreorderButton } from "@/components/PreorderButton";
import { KIT, KIT_CONTENTS, preorderUrl } from "@/lib/kit";
import { JsonLd } from "@/components/JsonLd";
import { kitProductSchema } from "@/lib/seo/schema";
import { taxSources } from "@/content/sources";

export const metadata: Metadata = {
  title: "SARS-ready crypto kit: declare crypto on your ITR12 | Satoshis & Rands",
  description: `Step-by-step kit for declaring crypto on your 2026/27 ITR12. R${KIT.preorderPrice} pre-order price, delivered by ${KIT.deliveryDate}.`,
  alternates: { canonical: "/crypto-tax-kit" },
  openGraph: { url: "/crypto-tax-kit", title: "SARS-ready crypto kit", images: [{ url: "/og-image.png", width: 1200, height: 630 }] },
};

const WHY_NOW = [
  { figure: "1 Mar 2026", text: "SA crypto exchanges started collecting your trades for SARS under CARF.", source: taxSources.carf },
  { figure: "31 May 2027", text: "Their first report of the 2026/27 tax year is due to SARS, before you file.", source: taxSources.carf },
  { figure: "R50,000", text: "Your annual capital gains exclusion for 2026/27. 40% of your net gain above it is added to your taxable income.", source: taxSources.budget },
];

export default function CryptoTaxKitPage() {
  const pay = preorderUrl();
  return (
    <main className="kit-page">
      <JsonLd id="kit-product-jsonld" data={kitProductSchema({ preorderOpen: Boolean(pay) })} />
      <Link href="/">← Satoshis &amp; Rands</Link>
      <PageIntro eyebrow={`Pre-order / ${KIT.taxYear} tax year`}>
        <h1>Declare your crypto to SARS without guessing</h1>
        <p>
          A step-by-step kit for putting crypto on your ITR12 for the {KIT.taxYear} tax year: the first year SA exchanges report your trades to SARS.
        </p>
      </PageIntro>

      <section className="kit-offer" aria-label="Get the kit">
        <div className="kit-card kit-card-main">
          <span className="kit-badge">{pay ? "Pre-order price" : "Pre-orders open soon"}</span>
          <p className="kit-price">
            <span className="kit-price-r">R</span>{KIT.preorderPrice}
            <span className="kit-price-later">R{KIT.launchPrice} after launch</span>
          </p>
          <p className="kit-delivery">
            {pay ? (
              <>Delivered to your inbox by <strong>{KIT.deliveryDate}</strong>, in time for the July 2027 filing season. Pay once, no subscription.</>
            ) : (
              <>The kit ships by <strong>{KIT.deliveryDate}</strong>. Sign up and we&apos;ll email you when pre-orders open at this price.</>
            )}
          </p>
          {pay ? (
            <>
              <PreorderButton href={pay} label={`Pre-order for R${KIT.preorderPrice}`} />
              <p className="kit-guarantee">
                <strong>Not in your inbox by {KIT.deliveryDate}? You get a full refund.</strong> Changed your mind before then? Email{" "}
                <a href={`mailto:${KIT.contactEmail}`}>{KIT.contactEmail}</a> for a full refund. Secure payment by Paystack.
              </p>
            </>
          ) : (
            <KitSignupForm source="kit-page" cta="Tell me when pre-orders open" />
          )}
        </div>
        {pay && (
          <div className="kit-card">
            <span className="kit-badge kit-badge-quiet">Not ready to buy?</span>
            <p className="kit-card-lead">Get an email when the kit launches, and a few SA crypto tax reminders before you file.</p>
            <KitSignupForm source="kit-page" />
          </div>
        )}
      </section>

      <section aria-labelledby="inside">
        <h2 id="inside">What&apos;s in the kit</h2>
        <ol className="kit-contents">
          {KIT_CONTENTS.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="why-now">
        <h2 id="why-now">Why this tax year is different</h2>
        <div className="kit-facts">
          {WHY_NOW.map((f) => (
            <div key={f.figure} className="kit-fact">
              <p className="kit-fact-figure">{f.figure}</p>
              <p>{f.text}</p>
              <a href={f.source.url} rel="noopener">Source: {f.source.title.replace(/^SARS\s*\S\s*/, "SARS: ")}</a>
            </div>
          ))}
        </div>
      </section>

      <section className="kit-fit" aria-labelledby="fit">
        <h2 id="fit">Is it for you?</h2>
        <div className="kit-fit-grid">
          <div>
            <h3>Made for</h3>
            <ul>
              <li>People who bought, sold or swapped crypto on Luno or VALR and file their own ITR12.</li>
              <li>Long-term holders and occasional traders who want to get it right the first time.</li>
              <li>Anyone with undeclared crypto from past years who wants to understand their options first.</li>
            </ul>
          </div>
          <div>
            <h3>Use a registered tax practitioner instead if</h3>
            <ul>
              <li>You use DeFi, many wallets, or overseas exchanges with thousands of trades.</li>
              <li>SARS has already opened an audit or sent you a letter of demand.</li>
              <li>You want someone to file for you or advise on your own situation.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="kit-legal" aria-label="Seller and terms">
        <p>
          The kit is education, not tax advice. It explains how SARS treats crypto and how to complete your own return; it does not review your
          figures or file for you. Sold by {KIT.seller} (registration {KIT.sellerRegistration}), {KIT.sellerCity}. Contact{" "}
          <a href={`mailto:${KIT.contactEmail}`}>{KIT.contactEmail}</a>. Payments are processed by Paystack. How we handle your email address:{" "}
          <Link href="/privacy">privacy notice</Link>.
        </p>
      </section>
    </main>
  );
}
