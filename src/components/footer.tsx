"use client";

import React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { UfaLogo, InstagramIcon } from "@/components/ufa-logo";
import { useLanguage } from "@/components/language-provider";
import { useSiteData } from "@/components/site-data-provider";

export function Footer() {
  const { lang } = useLanguage();
  const { academyInfo, programs } = useSiteData();

  return (
    <footer className="bg-[#09090B] text-white border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand Column — Logo only (no wordmark) */}
        <div className="md:col-span-5 space-y-5">
          <UfaLogo />
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316]">
            {lang === "ar" ? academyInfo.taglineAr : academyInfo.tagline}
          </p>
          <a
            href={academyInfo.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#A1A1AA] hover:text-[#F97316] underline underline-offset-4 max-w-sm leading-relaxed block w-fit transition-colors"
          >
            {lang === "ar" ? academyInfo.locationAr : academyInfo.location}
          </a>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={academyInfo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 text-xs uppercase tracking-[0.14em] text-white hover:border-[#F97316] hover:text-[#F97316] transition-colors"
            >
              <InstagramIcon className="h-4 w-4" />
              {academyInfo.instagramHandle}
            </a>
            {(academyInfo.mobiles?.length ? academyInfo.mobiles : [academyInfo.mobile]).map(
              (phoneNum) => (
                <a
                  key={phoneNum}
                  href={`tel:${phoneNum}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 text-xs uppercase tracking-[0.14em] text-white hover:border-[#F97316] hover:text-[#F97316] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {phoneNum}
                </a>
              ),
            )}
          </div>
        </div>

        {/* Programs Column */}
        <div className="md:col-span-4 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F97316]">
            {lang === "ar" ? "البرامج التدريبية" : "TRAINING PROGRAMS"}
          </p>
          <ul className="grid grid-cols-2 gap-2.5">
            {programs.map((program) => (
              <li key={program.slug}>
                <Link
                  href={`/programs/${program.slug}`}
                  className="text-xs uppercase tracking-[0.14em] text-[#A1A1AA] hover:text-white transition-colors"
                >
                  {lang === "ar" ? program.nameAr : program.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation Column */}
        <div className="md:col-span-3 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F97316]">
            {lang === "ar" ? "الأكاديمية" : "ACADEMY"}
          </p>
          <ul className="space-y-2.5">
            <li>
              <Link
                href="/#programs"
                className="text-xs uppercase tracking-[0.14em] text-[#A1A1AA] hover:text-white"
              >
                {lang === "ar" ? "التخصصات" : "Disciplines"}
              </Link>
            </li>
            <li>
              <Link
                href="/#facilities"
                className="text-xs uppercase tracking-[0.14em] text-[#A1A1AA] hover:text-white"
              >
                {lang === "ar" ? "مرافق الأكاديمية" : "Facilities"}
              </Link>
            </li>
            <li>
              <Link
                href="/#team"
                className="text-xs uppercase tracking-[0.14em] text-[#A1A1AA] hover:text-white"
              >
                {lang === "ar" ? "فريق التدريب" : "Our Team"}
              </Link>
            </li>
            <li>
              <Link
                href="/#location"
                className="text-xs uppercase tracking-[0.14em] text-[#A1A1AA] hover:text-white"
              >
                {lang === "ar" ? "الموقع" : "Location"}
              </Link>
            </li>
            <li>
              <Link
                href="/#founder"
                className="text-xs uppercase tracking-[0.14em] text-[#A1A1AA] hover:text-white"
              >
                {lang === "ar" ? "الشريك المؤسس — كابتن عجمي" : "Co-Founder — Coach Agamy"}
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                className="text-xs uppercase tracking-[0.14em] text-[#A1A1AA] hover:text-[#F97316]"
              >
                {lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="text-xs uppercase tracking-[0.14em] text-[#A1A1AA] hover:text-[#F97316]"
              >
                {lang === "ar" ? "الشروط والأحكام" : "Terms & Conditions"}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/15 py-5 px-4">
        <p className="text-center text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
          {lang === "ar"
            ? "© 2026 أكاديمية UFA — جميع الحقوق محفوظة."
            : "© 2026 UFA Academy — Ultimate Fight Academy Egypt. All Rights Reserved."}
        </p>
      </div>
    </footer>
  );
}
