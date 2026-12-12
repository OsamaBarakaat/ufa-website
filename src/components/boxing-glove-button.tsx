"use client";

import React from "react";
import Image from "next/image";

interface BoxingGloveButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  size?: "sm" | "md";
}

/**
 * Boxing-ring framed CTA button containing a real red leather boxing glove.
 * At rest, the ring showcases the glove; on hover, the glove jabs forward and reveals the CTA label.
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
      className={`group relative inline-flex items-center justify-center overflow-hidden bg-[#0B0B0E] border border-white/25 hover:border-[#F97316] cursor-pointer select-none transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
        isSmall ? "h-11 w-[138px]" : "h-14 w-[186px] md:h-16 md:w-[214px]"
      } ${className}`}
    >
      {/* Ring Canvas Spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(249,115,22,0.18),rgba(9,9,11,0.92)_75%)] group-hover:bg-[radial-gradient(circle_at_60%_45%,rgba(220,38,38,0.28),rgba(9,9,11,0.9)_75%)] transition-all duration-300"
      />

      {/* Top 3 Ring Ropes */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[4px] inset-x-0 flex flex-col gap-[2px] opacity-80"
      >
        <span className="h-[1px] w-full bg-[#DC2626]" />
        <span className="h-[1px] w-full bg-white/55" />
        <span className="h-[1px] w-full bg-[#F97316]/85" />
      </span>

      {/* Bottom 3 Ring Ropes */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[4px] inset-x-0 flex flex-col gap-[2px] opacity-80"
      >
        <span className="h-[1px] w-full bg-[#F97316]/85" />
        <span className="h-[1px] w-full bg-white/55" />
        <span className="h-[1px] w-full bg-[#DC2626]" />
      </span>

      {/* 4 Corner Ring Posts / Turnbuckles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 start-0 h-2.5 w-1.5 bg-[#DC2626] border-e border-b border-black/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 end-0 h-2.5 w-1.5 bg-[#F97316] border-s border-b border-black/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 start-0 h-2.5 w-1.5 bg-[#DC2626] border-e border-t border-black/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 end-0 h-2.5 w-1.5 bg-[#F97316] border-s border-t border-black/60"
      />

      {/* Inner Ring Content: Reveal Label on Hover + Jabbing Glove */}
      <span className="relative z-10 flex items-center justify-start w-full h-full px-3.5">
        {/* Label: hidden at rest, slides in cleanly on start side on hover */}
        <span
          className={`font-extrabold uppercase tracking-[0.1em] text-white whitespace-nowrap opacity-0 -translate-x-2 rtl:translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] ${
            isSmall ? "text-[10px]" : "text-xs md:text-sm"
          }`}
        >
          {label}
        </span>

        {/* Real Red Leather Boxing Glove: centered at rest, jabs to end side on hover */}
        <span
          className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out group-hover:translate-x-10 rtl:group-hover:-translate-x-10 group-hover:-rotate-6 rtl:group-hover:rotate-6 group-hover:scale-90 ${
            isSmall ? "p-2" : "p-2.5"
          }`}
        >
          <span className="relative h-full w-full max-w-[78px]">
            <Image
              src="/images/boxing-glove.png"
              alt=""
              fill
              sizes="96px"
              className="object-contain rtl:-scale-x-100 drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
            />
          </span>
        </span>
      </span>
    </button>
  );
}
