"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { ACADEMY_FACILITIES } from "@/data/academy";
import { useLanguage } from "@/components/language-provider";

export function FacilitiesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const { lang } = useLanguage();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let animationId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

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

  const scrollManual = (direction: "left" | "right") => {
    const el = containerRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.55);
    const halfWidth = el.scrollWidth / 2;

    if (direction === "left" && el.scrollLeft <= 10 && halfWidth > 0) {
      el.scrollLeft = halfWidth;
    }
    el.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  const loopedFacilities = [...ACADEMY_FACILITIES, ...ACADEMY_FACILITIES];

  return (
    <section
      id="facilities"
      className="py-16 md:py-24 bg-[#09090B] text-white border-b border-white/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#F97316]">
            {lang === "ar" ? "تجهيزات عالمية داخل الأكاديمية" : "BUILT FOR REAL COMBAT"}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white">
            {lang === "ar" ? "مرافق الأكاديمية" : "The Academy Arena"}
          </h2>
          <p className="text-sm md:text-base text-[#A1A1AA] leading-relaxed">
            {lang === "ar"
              ? "قفص MMA احترافي، حلبة ملاكمة، منطقة ساند باجز ثقيلة، وأرضية بساط عالية الكثافة مصممة للأمان والأداء."
              : "Full-spec MMA cage, competition boxing ring, heavy sandbag stations, and shock-absorbing mats—everything built for real training."}
          </p>
        </div>

        {/* Keep arrow buttons LTR so Left always scrolls left and Right always scrolls right */}
        <div dir="ltr" className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollManual("left")}
            aria-label={lang === "ar" ? "تمرير لليسار" : "Scroll facilities left"}
            className="h-10 w-10 border border-white/25 bg-[#121215] text-white hover:bg-[#F97316] hover:border-[#F97316] hover:text-[#09090B] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollManual("right")}
            aria-label={lang === "ar" ? "تمرير لليمين" : "Scroll facilities right"}
            className="h-10 w-10 border border-white/25 bg-[#121215] text-white hover:bg-[#F97316] hover:border-[#F97316] hover:text-[#09090B] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Infinite Auto-Scrolling Facility Cards */}
      <div
        ref={containerRef}
        dir="ltr"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex flex-row flex-nowrap w-max gap-5 px-4 sm:px-6 lg:px-8">
          {loopedFacilities.map((facility, idx) => (
            <article
              key={`${facility.id}-${idx}`}
              className="relative shrink-0 w-[82vw] sm:w-[48vw] md:w-[36vw] lg:w-[29vw] bg-[#121215] border border-white/15 group overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <Image
                  src={facility.image}
                  alt={lang === "ar" ? facility.titleAr : facility.title}
                  fill
                  sizes="(max-width: 640px) 82vw, (max-width: 1024px) 48vw, 29vw"
                  className="object-cover object-center ufa-photo-grade transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 ufa-photo-overlay" />
                <div
                  dir={lang === "ar" ? "rtl" : "ltr"}
                  className="absolute top-3 start-3"
                >
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/85 border border-[#F97316]/60 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F97316]">
                    <ShieldCheck className="h-3 w-3" />
                    {lang === "ar" ? facility.subtitleAr : facility.subtitle}
                  </span>
                </div>
              </div>

              <div
                dir={lang === "ar" ? "rtl" : "ltr"}
                className="p-5 flex-1 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-extrabold text-white leading-tight">
                    {lang === "ar" ? facility.titleAr : facility.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    {lang === "ar" ? facility.descriptionAr : facility.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F97316]">
                    {lang === "ar" ? facility.specsAr : facility.specs}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
