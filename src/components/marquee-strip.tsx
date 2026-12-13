"use client";

import React from "react";
import { useLanguage } from "@/components/language-provider";
import { useSiteData } from "@/components/site-data-provider";

interface MarqueeStripProps {
  items?: string[];
  itemsAr?: string[];
  variant?: "orange" | "dark";
}

const DEFAULT_ITEMS_EN = [
  "UNLEASH YOUR WARRIOR",
  "KIDS MARTIAL ARTS",
  "MMA",
  "KICKBOXING",
  "BOXING",
  "JIU-JITSU",
  "LADIES ONLY",
  "6 OF OCTOBER CITY CLUB - GATE 7",
];

const DEFAULT_ITEMS_AR = [
  "أطلق العنان للمقاتل بداخلك",
  "فنون قتالية للأطفال",
  "فنون القتال المختلطة MMA",
  "كيك بوكسينج",
  "ملاكمة",
  "جوجيتسو",
  "حصص خاصة للسيدات",
  "نادي مدينة 6 أكتوبر - بوابة 7",
];

export function MarqueeStrip({
  items,
  itemsAr,
  variant = "orange",
}: MarqueeStripProps) {
  const { lang } = useLanguage();
  const { marqueeConfig } = useSiteData();

  if (!marqueeConfig.enabled) return null;

  const list =
    lang === "ar"
      ? itemsAr ?? marqueeConfig.itemsAr ?? DEFAULT_ITEMS_AR
      : items ?? marqueeConfig.itemsEn ?? DEFAULT_ITEMS_EN;

  const bg =
    variant === "orange"
      ? "bg-[#F97316] text-[#09090B] border-y border-black/15"
      : "bg-[#09090B] text-white border-y border-white/15";

  const content = (
    <div className="flex items-center gap-8 px-4">
      {list.map((item, idx) => (
        <React.Fragment key={idx}>
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] whitespace-nowrap">
            {item}
          </span>
          <span
            aria-hidden="true"
            className={`text-[10px] ${
              variant === "orange" ? "text-[#09090B]" : "text-[#F97316]"
            }`}
          >
            ◆
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className={`w-full overflow-hidden py-3 select-none ${bg}`}>
      <div className="animate-marquee">
        {content}
        {content}
      </div>
    </div>
  );
}
