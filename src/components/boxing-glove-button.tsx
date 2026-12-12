"use client";

import React from "react";
import Image from "next/image";

interface BoxingGloveButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  size?: "sm" | "md";
}

/**
 * High-craft normal-sized UFA CTA button with retina-sharp boxing glove PNG,
 * metallic bevel, subtle sheen sweep, and clean unclipped hover jab + label reveal.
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
      className={`group relative inline-flex items-center justify-start overflow-hidden rounded-none bg-gradient-to-b from-[#1E1E24] to-[#0B0B0E] border border-[#F97316]/60 hover:border-[#F97316] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_6px_16px_rgba(0,0,0,0.45)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_24px_rgba(249,115,22,0.35)] cursor-pointer select-none transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
        isSmall
          ? "h-9 min-w-[126px] px-3.5"
          : "h-11 md:h-[48px] min-w-[148px] md:min-w-[176px] px-4 md:px-5"
      } ${className}`}
    >
      {/* Subtle warm radial glow behind the glove */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.18),transparent_68%)] group-hover:bg-[radial-gradient(circle_at_72%_50%,rgba(220,38,38,0.28),transparent_65%)] transition-all duration-300"
      />

      {/* Metallic light sheen sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/12 to-transparent skew-x-[-20deg] translate-x-0 group-hover:translate-x-[320%] transition-transform duration-700 ease-out"
      />

      {/* Label: hidden at rest, slides in crisply on hover */}
      <span
        className={`relative z-10 font-extrabold uppercase tracking-[0.12em] text-white whitespace-nowrap opacity-0 -translate-x-2 rtl:translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-250 ease-out drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] ${
          isSmall ? "text-[10px]" : "text-[11px] md:text-xs"
        }`}
      >
        {label}
      </span>

      {/* Retina-sharp Red Leather Boxing Glove */}
      <span
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-250 ease-out group-hover:-rotate-6 rtl:group-hover:rotate-6 group-hover:scale-90 ${
          isSmall
            ? "p-1.5 group-hover:translate-x-[34px] rtl:group-hover:-translate-x-[34px]"
            : "p-1.5 md:p-2 group-hover:translate-x-[40px] md:group-hover:translate-x-[46px] rtl:group-hover:-translate-x-[40px] md:rtl:group-hover:-translate-x-[46px]"
        }`}
      >
        <span className="relative h-full w-full max-w-[66px] md:max-w-[76px]">
          <Image
            src="/images/boxing-glove.png"
            alt=""
            fill
            quality={95}
            sizes="180px"
            className="object-contain rtl:-scale-x-100 drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
          />
        </span>
      </span>
    </button>
  );
}
