"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TEAM_SLIDES } from "@/data/academy";
import { useLanguage } from "@/components/language-provider";

export function CoachesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const { lang } = useLanguage();

  // Seamless infinite auto-scroll that also supports manual left/right scrolling
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let animationId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 55;

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!paused && el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += speedPxPerSec * dt;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }
      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, [paused]);

  const scrollManual = (direction: "prev" | "next") => {
    const el = containerRef.current;
    if (!el) return;
    const step = Math.max(300, el.clientWidth * 0.6);
    const halfWidth = el.scrollWidth / 2;

    if (direction === "prev" && el.scrollLeft <= 10 && halfWidth > 0) {
      el.scrollLeft = halfWidth;
    }
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  // Duplicate once internally for seamless infinite wrap
  const loopedSlides = [...TEAM_SLIDES, ...TEAM_SLIDES];

  return (
    <section
      id="team"
      className="py-16 md:py-24 bg-[#EAEAE6] text-[#09090B] border-b border-black/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#DC2626]">
            {lang === "ar" ? "أبطال ومدربو الأكاديمية" : "MEET THE COACHES"}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#09090B]">
            {lang === "ar" ? "فريق التدريب" : "OUR TEAM"}
          </h2>
        </div>

        {/* Manual Left / Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollManual("prev")}
            aria-label="Scroll team left"
            className="h-10 w-10 border border-black/25 bg-white hover:bg-[#DC2626] hover:border-[#DC2626] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollManual("next")}
            aria-label="Scroll team right"
            className="h-10 w-10 border border-black/25 bg-white hover:bg-[#DC2626] hover:border-[#DC2626] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Single Horizontal Row — Infinite Auto-Scroll + Manual Left/Right Scroll */}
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
            <div
              key={`${slide.id}-${index}`}
              className="relative shrink-0 w-[72vw] sm:w-[42vw] md:w-[30vw] lg:w-[23vw] aspect-[3/4] overflow-hidden bg-[#09090B] border border-black/20 group"
            >
              <Image
                src={slide.image}
                alt={lang === "ar" ? slide.nameAr : slide.name}
                fill
                sizes="(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 23vw"
                className="object-cover object-top red-dragon-img transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 red-dragon-overlay" />

              {/* Bottom Overlaid Name & Discipline */}
              <div
                dir={lang === "ar" ? "rtl" : "ltr"}
                className="absolute bottom-5 inset-x-5 space-y-1"
              >
                <h3 className="font-serif text-lg sm:text-xl font-extrabold text-[#F5F5F4] leading-tight">
                  {lang === "ar" ? slide.nameAr : slide.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#D4D4D8] leading-snug">
                  {lang === "ar" ? slide.disciplineAr : slide.discipline}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
