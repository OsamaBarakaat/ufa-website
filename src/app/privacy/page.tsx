import type { Metadata } from "next";
import { LegalPageClient } from "@/components/legal-page-client";

export const metadata: Metadata = {
  title: "Privacy Policy | سياسة الخصوصية",
  description: "UFA Academy Egypt privacy policy for athletes, members, and parents.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalPageClient type="privacy" />;
}
