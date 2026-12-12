"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { ACADEMY_INFO } from "@/data/academy";
import { BookingDialog } from "@/components/booking-dialog";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";

export function HeroVideo() {
  const [muted, setMuted] = useState(true);
  const { lang } = useLanguage();

  return (
    <section
      aria-label={lang === "ar" ? "فيديو مقدمة أكاديمية UFA" : "UFA Academy Intro Video"}
      className="relative w-full h-[44vh] min-h-[340px] md:h-screen md:min-h-[660px] overflow-hidden bg-[#09090B]"
    >
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted={muted}
          loop
          playsInline
          poster={ACADEMY_INFO.introVideoPoster}
          className="h-full w-full object-cover object-center ufa-photo-grade"
        >
          <source src={ACADEMY_INFO.introVideoPath} type="video/mp4" />
        </video>

        {/* Dark dramatic overlay */}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 ufa-photo-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent rtl:bg-gradient-to-l" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-6 md:pb-20 pt-24 md:pt-32">
        <div className="max-w-2xl space-y-2.5 md:space-y-5">
          <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.24em] md:tracking-[0.28em] text-[#F97316]">
            {lang === "ar" ? ACADEMY_INFO.taglineAr : ACADEMY_INFO.tagline}
          </p>

          <h1 className="font-serif text-2xl sm:text-4xl md:text-6xl lg:text-[74px] font-extrabold uppercase tracking-tight leading-[1.05] text-white">
            {lang === "ar" ? (
              <>
                أكاديمية UFA
                <br />
                للفنون القتالية.
              </>
            ) : (
              <>
                ULTIMATE FIGHT
                <br />
                ACADEMY.
              </>
            )}
          </h1>

          <p className="hidden md:block text-base lg:text-lg text-[#E4E4E7] max-w-xl leading-relaxed">
            {lang === "ar"
              ? "تدريب قتالي حقيقي للأطفال، MMA، الكيك بوكسينج، الملاكمة، الجوجيتسو، المصارعة وحصص السيدات."
              : "Real combat sports training across Kids, MMA, Kickboxing, Boxing, Jiu-Jitsu, Wrestling, and Ladies—led by championship coaches."}
          </p>

          <div className="flex flex-nowrap items-center gap-2.5 md:gap-4 pt-1 md:pt-2">
            <BookingDialog
              triggerLabel={lang === "ar" ? "احجز حصة مجانية" : "Book Free Trial"}
              triggerClassName="bg-[#F97316] hover:bg-[#EA580C] text-[#09090B] font-bold px-4 py-2.5 md:px-7 md:py-4 text-[10px] md:text-xs whitespace-nowrap"
            />
            <Link href="/#programs" className="shrink-0">
              <Button
                variant="outline"
                className="rounded-none border-white/45 bg-black/45 hover:bg-white hover:text-[#09090B] text-white uppercase tracking-[0.12em] font-semibold text-[10px] md:text-xs px-4 py-2.5 md:px-7 md:py-4 h-auto whitespace-nowrap cursor-pointer"
              >
                {lang === "ar" ? "البرامج" : "Programs"}
                <ArrowRight className="ms-1.5 h-3 w-3 md:h-3.5 md:w-3.5 rtl:rotate-180" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Sound Toggle */}
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={
            muted
              ? lang === "ar"
                ? "تشغيل الصوت"
                : "Unmute video"
              : lang === "ar"
              ? "كتم الصوت"
              : "Mute video"
          }
          className="flex absolute bottom-3 end-3 md:bottom-8 md:end-8 items-center gap-1.5 md:gap-2 px-2.5 py-1.5 md:px-3 md:py-2 border border-white/25 bg-black/75 text-white hover:border-[#F97316] hover:text-[#F97316] transition-colors text-[9px] md:text-[10px] uppercase tracking-[0.16em] cursor-pointer"
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">
            {muted ? (lang === "ar" ? "صامت" : "Muted") : lang === "ar" ? "الصوت مفعل" : "Sound On"}
          </span>
        </button>
      </div>
    </section>
  );
}
