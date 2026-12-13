"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { ACADEMY_INFO } from "@/data/academy";
import { BookingDialog } from "@/components/booking-dialog";
import { useLanguage } from "@/components/language-provider";
import { useSiteData } from "@/components/site-data-provider";
import { Button } from "@/components/ui/button";

export function HeroVideo() {
  const [muted, setMuted] = useState(true);
  const { lang } = useLanguage();
  const { heroMedia } = useSiteData();

  return (
    <section
      aria-label={lang === "ar" ? "فيديو مقدمة أكاديمية UFA" : "UFA Academy Intro Video"}
      className="relative w-full h-[78vh] min-h-[520px] md:h-screen md:min-h-[660px] overflow-hidden bg-[#09090B]"
    >
      <div className="absolute inset-0 z-0">
        <video
          key={heroMedia.heroVideoUrl}
          autoPlay
          muted={muted}
          loop
          playsInline
          poster={heroMedia.heroPosterUrl || ACADEMY_INFO.introVideoPoster}
          className="h-full w-full object-cover object-center ufa-photo-grade"
        >
          <source src={heroMedia.heroVideoUrl || ACADEMY_INFO.introVideoPath} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 ufa-photo-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent rtl:bg-gradient-to-l" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-7 md:pb-20 pt-24 md:pt-32">
        <div className="w-full space-y-3 md:space-y-5">
          <div className="max-w-2xl space-y-2.5 md:space-y-5">
            <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.24em] md:tracking-[0.28em] text-[#F97316]">
              {lang === "ar" ? ACADEMY_INFO.taglineAr : ACADEMY_INFO.tagline}
            </p>

            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[74px] font-extrabold uppercase tracking-tight leading-[1.05] text-white">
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
          </div>

          {/* Aligned Bottom Action Row: Book Now Glove + Programs + Sound Toggle */}
          <div className="flex items-center justify-between gap-2.5 pt-1 md:pt-2">
            <div className="flex items-center gap-2.5 md:gap-4">
              <BookingDialog
                triggerVariant="glove"
                triggerLabel={lang === "ar" ? "احجز الآن" : "Book Now"}
              />
              <Link href="/#programs" className="shrink-0">
                <Button
                  variant="outline"
                  className="rounded-none border-white/45 bg-black/45 hover:bg-white hover:text-[#09090B] text-white uppercase tracking-[0.12em] font-semibold text-[10px] md:text-xs px-4 h-11 md:h-[48px] md:px-7 whitespace-nowrap cursor-pointer"
                >
                  {lang === "ar" ? "البرامج" : "Programs"}
                  <ArrowRight className="ms-1.5 h-3 w-3 md:h-3.5 md:w-3.5 rtl:rotate-180" />
                </Button>
              </Link>
            </div>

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
              className="inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 h-11 md:h-[48px] border border-white/25 bg-black/75 text-white hover:border-[#F97316] hover:text-[#F97316] transition-colors text-[9px] md:text-[10px] uppercase tracking-[0.16em] cursor-pointer shrink-0"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              <span className="hidden sm:inline">
                {muted
                  ? lang === "ar"
                    ? "صامت"
                    : "Muted"
                  : lang === "ar"
                  ? "الصوت مفعل"
                  : "Sound On"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
