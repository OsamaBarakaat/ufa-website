"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/components/language-provider";
import { useSiteData } from "@/components/site-data-provider";

export function LegalPageClient({ type }: { type: "privacy" | "terms" }) {
  const { lang } = useLanguage();
  const { legalPages, academyInfo } = useSiteData();

  const isPrivacy = type === "privacy";
  const title = isPrivacy
    ? lang === "ar"
      ? "سياسة الخصوصية"
      : "Privacy Policy"
    : lang === "ar"
      ? "الشروط والأحكام"
      : "Terms & Conditions";

  const content = isPrivacy
    ? lang === "ar"
      ? legalPages.privacyAr
      : legalPages.privacyEn
    : lang === "ar"
      ? legalPages.termsAr
      : legalPages.termsEn;

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-white">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#A1A1AA] hover:text-[#F97316] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            {lang === "ar" ? "العودة للرئيسية" : "Back to Home"}
          </Link>

          <div className="space-y-3 border-b border-white/15 pb-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#F97316]">
              {lang === "ar" ? academyInfo.nameAr : academyInfo.name}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
              {title}
            </h1>
          </div>

          <div className="border border-white/15 bg-[#121215] p-6 sm:p-10 text-sm sm:text-base text-[#E4E4E7] leading-relaxed whitespace-pre-line">
            {content}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
