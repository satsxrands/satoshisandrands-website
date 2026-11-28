import type { Metadata } from "next";
import { InformationPage } from "@/components/InformationPage";
import { ConfirmSignup } from "@/components/ConfirmSignup";

export const metadata: Metadata = {
  title: "Confirm your email",
  robots: { index: false, follow: false },
};

export default function ConfirmPage() {
  return (
    <InformationPage title="Confirm your email">
      <ConfirmSignup />
    </InformationPage>
  );
}
