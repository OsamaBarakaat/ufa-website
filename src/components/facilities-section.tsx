"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { useSiteData } from "@/components/site-data-provider";
import { useAutoScroll } from "@/lib/use-auto-scroll";

export function FacilitiesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const { lang } = useLanguage();
  const { facilities } = useSiteData();

  const { scrollManual } = useAutoScroll(containerRef, paused, 44);
  const loopedFacilities = [...facilities, ...facilities];

  return (
    <section
      id="facilities"
      className="py-16 md:py-24 bg-[#09090B] text-white border-b border-white/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white">
            {lang === "ar" ? "مرافق الأكاديمية" : "The Academy Arena"}
          </h2>
          <p className="text-sm md:text-base text-[#A1A1AA] leading-relaxed">
            {lang === "ar"
              ? "قفص MMA احترافي، حلبة ملاكمة، منطقة ساند باجز ثقيلة، وأرضية بساط عالية الكثافة مصممة للأمان والأداء."
              : "Full-spec MMA cage, competition boxing ring, heavy sandbag stations, and shock-absorbing mats."}
          </p>
        </div>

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

      {/* Smooth Infinite Auto-Scrolling Facility Cards (clean photos, no top overlay badges) */}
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
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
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
