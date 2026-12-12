"use client";

import React from "react";
import Image from "next/image";

interface BoxingGloveButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  size?: "sm" | "md";
}

/**
 * Normal-sized UFA button featuring the real red leather boxing glove PNG.
 * At rest shows the glove; on hover the glove jabs forward and reveals the CTA label.
 */
export function BoxingGloveButton({
  label,
  size = "md",
  className = "",
  ...props
}: BoxingGloveButtonProps) {
  const isSmall = size === "sm";

  return (
    <button
      type="button"
      aria-label={label}
      {...props}
      className={`group relative inline-flex items-center justify-start overflow-hidden rounded-none bg-[#121215] border border-white/35 hover:border-[#F97316] cursor-pointer select-none transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
        isSmall
          ? "h-9 min-w-[118px] px-3.5"
          : "h-10 md:h-[46px] min-w-[136px] md:min-w-[164px] px-4 md:px-5"
      } ${className}`}
    >
      {/* Label: hidden at rest, slides in on hover */}
      <span
        className={`relative z-10 font-bold uppercase tracking-[0.12em] text-white whitespace-nowrap opacity-0 -translate-x-2 rtl:translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 ease-out ${
          isSmall ? "text-[10px]" : "text-[10px] md:text-xs"
        }`}
      >
        {label}
      </span>

      {/* Real Red Leather Boxing Glove: centered at rest, jabs to end side on hover */}
      <span
        className={`absolute inset-0 flex items-center justify-center transition-all duration-200 ease-out group-hover:translate-x-9 rtl:group-hover:-translate-x-9 group-hover:-rotate-6 rtl:group-hover:rotate-6 group-hover:scale-90 ${
          isSmall ? "p-1.5" : "p-1.5 md:p-2"
        }`}
      >
        <span className="relative h-full w-full max-w-[64px]">
          <Image
            src="/images/boxing-glove.png"
            alt=""
            fill
            sizes="72px"
            className="object-contain rtl:-scale-x-100 drop-shadow-[0_3px_8px_rgba(0,0,0,0.8)]"
          />
        </span>
      </span>
    </button>
  );
}
