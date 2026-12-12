"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { UfaLogo, InstagramIcon } from "@/components/ufa-logo";
import { ACADEMY_INFO, PROGRAMS } from "@/data/academy";
import { useLanguage } from "@/components/language-provider";

export function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="bg-[#09090B] text-[#F5F5F4] border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-5">
          <UfaLogo />
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#DC2626]">
            {lang === "ar" ? ACADEMY_INFO.taglineAr : ACADEMY_INFO.tagline}
          </p>
          <p className="text-sm text-[#A1A1AA] max-w-sm leading-relaxed">
            {lang === "ar" ? ACADEMY_INFO.locationAr : ACADEMY_INFO.location}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={ACADEMY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 text-xs uppercase tracking-[0.14em] text-[#F5F5F4] hover:border-[#DC2626] hover:text-[#DC2626] transition-colors"
            >
              <InstagramIcon className="h-4 w-4" />
              {ACADEMY_INFO.instagramHandle}
            </a>
            <a
              href={`tel:${ACADEMY_INFO.mobile}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 text-xs uppercase tracking-[0.14em] text-[#F5F5F4] hover:border-[#DC2626] hover:text-[#DC2626] transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              {ACADEMY_INFO.mobile}
            </a>
            <a
              href={ACADEMY_INFO.heroVideoReelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#DC2626]/60 text-xs uppercase tracking-[0.14em] text-[#F5F5F4] hover:bg-[#DC2626] hover:text-white transition-colors"
            >
              {lang === "ar" ? "الريل الرسمي" : "Official Reel"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Programs Column */}
        <div className="md:col-span-4 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#DC2626]">
            {lang === "ar" ? "البرامج التدريبية" : "TRAINING PROGRAMS"}
          </p>
          <ul className="grid grid-cols-2 gap-2.5">
            {PROGRAMS.map((program) => (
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
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#DC2626]">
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
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/15 py-5 px-4">
        <p className="text-center text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
          © 2026 UFA Academy — Ultimate Fight Academy Egypt. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
