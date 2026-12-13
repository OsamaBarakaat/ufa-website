"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, Play } from "lucide-react";
import { BookingDialog } from "@/components/booking-dialog";
import { useLanguage } from "@/components/language-provider";
import { useSiteData } from "@/components/site-data-provider";

export function FounderSection() {
  const { lang } = useLanguage();
  const { founder } = useSiteData();
  const [showVideo, setShowVideo] = useState(false);

  const specialties =
    lang === "ar" ? founder.specialtiesAr : founder.specialties;
  const credentials =
    lang === "ar" ? founder.credentialsAr : founder.credentials;

  return (
    <section
      id="founder"
      className="py-16 md:py-24 bg-[#09090B] text-white border-t border-white/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#F97316]/50 bg-[#121215]">
              {showVideo ? (
                <video
                  key={founder.videoUrl}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={founder.image}
                  className="h-full w-full object-cover"
                >
                  <source src={founder.videoUrl} type="video/mp4" />
                </video>
              ) : (
                <>
                  <Image
                    src={founder.image}
                    alt={lang === "ar" ? founder.nameAr : founder.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top ufa-photo-grade"
                  />
                  <div className="absolute inset-0 ufa-photo-overlay" />
                  <button
                    type="button"
                    onClick={() => setShowVideo(true)}
                    aria-label={
                      lang === "ar"
                        ? "تشغيل فيديو كابتن عجمي"
                        : "Play Coach Agamy training video"
                    }
                    className="absolute top-4 end-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/85 border border-[#F97316] text-[10px] font-bold uppercase tracking-[0.16em] text-[#F97316] hover:bg-[#F97316] hover:text-[#09090B] transition-colors cursor-pointer"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    {lang === "ar" ? "فيديو التدريب" : "Watch Training"}
                  </button>
                  <div className="absolute bottom-5 inset-x-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F97316]">
                      {lang === "ar" ? founder.roleAr : founder.role}
                    </p>
                    <p className="font-serif text-2xl sm:text-3xl font-extrabold uppercase text-white mt-1">
                      {lang === "ar" ? founder.nameAr : founder.name}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F97316]">
                {lang === "ar" ? "الشريك المؤسس" : "CO-FOUNDER"}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight leading-tight text-white">
                {lang === "ar"
                  ? "تحت قيادة كابتن عجمي — على البساط كل يوم."
                  : "CO-FOUNDED BY COACH AGAMY. ACTIVE ON THE MATS."}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed max-w-2xl">
              {lang === "ar" ? founder.bioAr : founder.bio}
            </p>

            {/* Specialties */}
            <div className="flex flex-wrap gap-2">
              {specialties.map((spec) => (
                <span
                  key={spec}
                  className="px-3.5 py-2 border border-[#F97316]/60 bg-[#F97316]/10 text-xs font-semibold uppercase tracking-[0.12em] text-white"
                >
                  {spec}
                </span>
              ))}
            </div>

            {/* Credential Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {credentials.map((cred) => (
                <div
                  key={cred}
                  className="p-4 border border-white/15 bg-[#121215] flex items-center gap-3"
                >
                  <Award className="h-4 w-4 text-[#F97316] shrink-0" />
                  <span className="text-xs font-medium text-white/90">{cred}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <BookingDialog
                triggerLabel={
                  lang === "ar"
                    ? "احجز جلسة 1-on-1 مع كابتن عجمي"
                    : "Book 1-on-1 Session with Coach Agamy"
                }
                mode="private"
                triggerClassName="bg-[#F97316] hover:bg-[#EA580C] text-[#09090B] font-bold w-full sm:w-auto px-5 py-3.5 sm:px-7 sm:py-4 text-[11px] sm:text-xs"
              />
              <BookingDialog
                triggerVariant="glove"
                triggerLabel={lang === "ar" ? "احجز الآن" : "Book Now"}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
