import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import TermsContent, { subtitle, updated } from "@/components/legal/TermsContent";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms for using the A2Z Contracting LLC website and for the text messages we send.",
  alternates: { canonical: "/terms-conditions" },
};

export default function Page() {
  return (
    <LegalPage title="Terms & Conditions" subtitle={subtitle} updated={updated}>
      <TermsContent />
    </LegalPage>
  );
}
