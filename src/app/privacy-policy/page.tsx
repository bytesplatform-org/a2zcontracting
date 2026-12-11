import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import PrivacyContent, { subtitle } from "@/components/legal/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How A2Z Contracting LLC handles the information you send through this website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" subtitle={subtitle}>
      <PrivacyContent />
    </LegalPage>
  );
}
