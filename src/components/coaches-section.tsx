"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { useSiteData } from "@/components/site-data-provider";
import { useAutoScroll } from "@/lib/use-auto-scroll";

export function CoachesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const { lang } = useLanguage();
  const { coaches } = useSiteData();

  const { scrollManual } = useAutoScroll(containerRef, paused, 52);
  const loopedSlides = [...coaches, ...coaches];

  return (
    <section
      id="team"
      className="py-16 md:py-24 bg-[#F4F4F5] text-[#09090B] border-b border-black/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#09090B]">
            {lang === "ar" ? "فريق التدريب" : "OUR TEAM"}
          </h2>
          <p className="text-xs sm:text-sm text-[#52525B]">
            {lang === "ar"
              ? "اضغط على أي كابتن لعرض ملفه الكامل وفيديو التدريب."
              : "Click any coach to view their full profile, training video, and photos."}
          </p>
        </div>

        <div dir="ltr" className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollManual("left")}
            aria-label={lang === "ar" ? "تمرير لليسار" : "Scroll team left"}
            className="h-10 w-10 border border-black/25 bg-white text-[#09090B] hover:bg-[#F97316] hover:border-[#F97316] hover:text-[#09090B] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollManual("right")}
            aria-label={lang === "ar" ? "تمرير لليمين" : "Scroll team right"}
            className="h-10 w-10 border border-black/25 bg-white text-[#09090B] hover:bg-[#F97316] hover:border-[#F97316] hover:text-[#09090B] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Smooth Infinite Auto-Scrolling Coach Cards -> Opens Dedicated Coach Page */}
      <div
        ref={containerRef}
        dir="ltr"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex flex-row flex-nowrap w-max gap-4 px-4 sm:px-6 lg:px-8">
          {loopedSlides.map((slide, index) => (
            <Link
              key={`${slide.id}-${index}`}
              href={`/coaches/${slide.id}`}
              className="relative shrink-0 w-[72vw] sm:w-[42vw] md:w-[30vw] lg:w-[23vw] aspect-[3/4] overflow-hidden bg-[#09090B] border border-black/20 group block"
            >
              <Image
                src={slide.image}
                alt={lang === "ar" ? slide.nameAr : slide.name}
                fill
                sizes="(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 23vw"
                className="object-cover object-top ufa-photo-grade transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 ufa-photo-overlay" />

              {/* Bottom Overlaid Name & Discipline (no top badge) */}
              <div
                dir={lang === "ar" ? "rtl" : "ltr"}
                className="absolute bottom-5 inset-x-5 space-y-1"
              >
                <h3 className="font-serif text-lg sm:text-xl font-extrabold text-white leading-tight group-hover:text-[#F97316] transition-colors">
                  {lang === "ar" ? slide.nameAr : slide.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#E4E4E7] leading-snug line-clamp-2">
                  {lang === "ar" ? slide.disciplineAr : slide.discipline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
