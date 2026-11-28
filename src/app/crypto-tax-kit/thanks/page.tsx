import type { Metadata } from "next";
import Link from "next/link";
import { InformationPage } from "@/components/InformationPage";
import { KIT } from "@/lib/kit";

// Paystack sends buyers here after payment. Anyone can open the URL, so the
// page never claims a payment happened; Paystack's receipt email is the proof.
export const metadata: Metadata = {
  title: "Thanks for your pre-order",
  robots: { index: false, follow: false },
  alternates: { canonical: "/crypto-tax-kit/thanks" },
};

export default function ThanksPage() {
  return (
    <InformationPage title="Thanks for your pre-order">
      <p>
        Paystack emails your receipt as soon as the payment goes through. Keep it: it is your proof of purchase.
      </p>
      <p>
        We&apos;ll send the {KIT.name} to the email address you paid with by <strong>{KIT.deliveryDate}</strong>. If it isn&apos;t in
        your inbox by then, you get a full refund.
      </p>
      <p>
        No receipt within an hour, or want to change the delivery address? Email{" "}
        <a href={`mailto:${KIT.contactEmail}`}>{KIT.contactEmail}</a>.
      </p>
      <p>
        <Link href="/tax-tools">Meanwhile, try the free crypto tax tools →</Link>
      </p>
    </InformationPage>
  );
}
