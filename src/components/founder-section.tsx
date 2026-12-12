"use client";

import React from "react";
import Image from "next/image";
import { Award } from "lucide-react";
import { FOUNDER_AGAMY } from "@/data/academy";
import { BookingDialog } from "@/components/booking-dialog";
import { useLanguage } from "@/components/language-provider";

export function FounderSection() {
  const { lang } = useLanguage();

  const specialties =
    lang === "ar" ? FOUNDER_AGAMY.specialtiesAr : FOUNDER_AGAMY.specialties;
  const credentials =
    lang === "ar" ? FOUNDER_AGAMY.credentialsAr : FOUNDER_AGAMY.credentials;

  return (
    <section
      id="founder"
      className="py-16 md:py-24 bg-[#09090B] text-[#F5F5F4] border-t border-white/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#DC2626]/50 bg-[#141417]">
              <Image
                src={FOUNDER_AGAMY.image}
                alt={lang === "ar" ? FOUNDER_AGAMY.nameAr : FOUNDER_AGAMY.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top red-dragon-img"
              />
              <div className="absolute inset-0 red-dragon-overlay" />
              <div className="absolute bottom-5 inset-x-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#DC2626]">
                  {lang === "ar" ? FOUNDER_AGAMY.roleAr : FOUNDER_AGAMY.role}
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-extrabold uppercase text-[#F5F5F4] mt-1">
                  {lang === "ar" ? FOUNDER_AGAMY.nameAr : FOUNDER_AGAMY.name}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#DC2626]">
                {lang === "ar" ? "الشريك المؤسس" : "CO-FOUNDER"}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight leading-tight text-[#F5F5F4]">
                {lang === "ar"
                  ? "تحت قيادة كابتن عجمي — على البساط كل يوم."
                  : "CO-FOUNDED BY COACH AGAMY. ACTIVE ON THE MATS."}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed max-w-2xl">
              {lang === "ar" ? FOUNDER_AGAMY.bioAr : FOUNDER_AGAMY.bio}
            </p>

            {/* Specialties */}
            <div className="flex flex-wrap gap-2">
              {specialties.map((spec) => (
                <span
                  key={spec}
                  className="px-3.5 py-2 border border-[#DC2626]/60 bg-[#DC2626]/10 text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F5F4]"
                >
                  {spec}
                </span>
              ))}
            </div>

            {/* 4 Credential Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {credentials.map((cred) => (
                <div
                  key={cred}
                  className="p-4 border border-white/15 bg-[#141417] flex items-center gap-3"
                >
                  <Award className="h-4 w-4 text-[#DC2626] shrink-0" />
                  <span className="text-xs font-medium text-[#F5F5F4]/90">{cred}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <BookingDialog
                triggerLabel={
                  lang === "ar"
                    ? "احجز جلسة 1-on-1 مع كابتن عجمي"
                    : "Book 1-on-1 Session with Coach Agamy"
                }
                mode="private"
                triggerClassName="bg-[#DC2626] hover:bg-[#991B1B] text-white px-7 py-4"
              />
              <BookingDialog
                triggerLabel={lang === "ar" ? "احجز تجربة مجانية" : "Book Free Trial"}
                triggerVariant="outline"
                triggerClassName="border-white/40 text-[#F5F5F4] hover:bg-white hover:text-[#09090B] px-6 py-4"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
