import type { Metadata } from "next";
import { LegalPageClient } from "@/components/legal-page-client";

export const metadata: Metadata = {
  title: "Terms & Conditions | الشروط والأحكام",
  description: "UFA Academy Egypt terms and conditions for memberships and training sessions.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPageClient type="terms" />;
}
