"use client";

import React from "react";

interface BoxingGloveButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  size?: "sm" | "md";
}

/**
 * Classic Muhammad Ali-inspired boxing glove CTA button that jabs forward on hover.
 */
export function BoxingGloveButton({
  label,
  size = "md",
  className = "",
  ...props
}: BoxingGloveButtonProps) {
  const dims =
    size === "sm"
      ? "h-11 px-4 min-w-[126px]"
      : "h-14 px-6 min-w-[162px]";

  return (
    <button
      type="button"
      {...props}
      className={`group relative inline-flex items-center justify-center cursor-pointer select-none bg-transparent border-0 p-0 focus:outline-none ${dims} ${className}`}
    >
      <span className="relative inline-flex items-center justify-center w-full h-full transition-transform duration-200 ease-out group-hover:translate-x-2 rtl:group-hover:-translate-x-2 group-hover:-translate-y-0.5 group-hover:-rotate-3 rtl:group-hover:rotate-3 group-hover:scale-105 active:translate-x-3 rtl:active:-translate-x-3 active:scale-95">
        <svg
          viewBox="0 0 180 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full drop-shadow-[0_6px_14px_rgba(220,38,38,0.45)] group-hover:drop-shadow-[0_10px_22px_rgba(249,115,22,0.55)] transition-all duration-200"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="gloveLeather" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="55%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#991B1B" />
            </linearGradient>
            <linearGradient id="gloveCuff" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#27272A" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
          </defs>

          {/* Wrist cuff */}
          <rect
            x="4"
            y="22"
            width="34"
            height="54"
            rx="6"
            fill="url(#gloveCuff)"
            stroke="#F97316"
            strokeWidth="2"
          />
          <line x1="14" y1="30" x2="14" y2="68" stroke="#F4F4F5" strokeWidth="1.5" strokeOpacity="0.45" />

          {/* Main padded fist */}
          <path
            d="M36 18 C36 9, 52 5, 118 7 C154 8, 174 22, 174 44 C174 66, 152 78, 116 79 C76 80, 48 77, 36 73 Z"
            fill="url(#gloveLeather)"
            stroke="#7F1D1D"
            strokeWidth="2"
          />

          {/* Tucked thumb */}
          <path
            d="M52 67 C68 60, 96 63, 108 74 C113 79, 106 88, 92 89 C70 90, 50 84, 46 76 C44 72, 47 69, 52 67 Z"
            fill="#B91C1C"
            stroke="#7F1D1D"
            strokeWidth="2"
          />

          {/* Leather sheen highlight */}
          <path
            d="M56 17 C84 13, 128 14, 150 24"
            stroke="white"
            strokeOpacity="0.32"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>

        <span
          className={`relative z-10 ps-5 font-extrabold uppercase tracking-[0.12em] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)] whitespace-nowrap ${
            size === "sm" ? "text-[11px]" : "text-xs md:text-sm"
          }`}
        >
          {label}
        </span>
      </span>
    </button>
  );
}
