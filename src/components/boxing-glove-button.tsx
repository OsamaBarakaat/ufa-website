"use client";

import React from "react";

interface BoxingGloveButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  size?: "sm" | "md";
}

/**
 * Detailed Muhammad Ali / Everlast-inspired red leather boxing glove CTA button
 * with natural aspect ratio, multi-layer leather shading, stitching, and a jab-punch hover effect.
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
      {...props}
      className={`group relative inline-flex items-center justify-center cursor-pointer select-none bg-transparent border-0 p-0 focus:outline-none ${
        isSmall ? "h-12 w-[142px]" : "h-16 w-[188px]"
      } ${className}`}
    >
      <span className="relative inline-flex items-center justify-center w-full h-full transition-transform duration-200 ease-out group-hover:translate-x-2.5 rtl:group-hover:-translate-x-2.5 group-hover:-translate-y-0.5 group-hover:-rotate-3 rtl:group-hover:rotate-3 group-hover:scale-105 active:translate-x-3.5 rtl:active:-translate-x-3.5 active:scale-95">
        <svg
          viewBox="0 0 220 118"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full drop-shadow-[0_8px_18px_rgba(0,0,0,0.65)] group-hover:drop-shadow-[0_12px_24px_rgba(220,38,38,0.55)] transition-all duration-200"
        >
          <defs>
            {/* Main red leather body gradient */}
            <radialGradient id="aliGloveBody" cx="42%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#F87171" />
              <stop offset="28%" stopColor="#DC2626" />
              <stop offset="72%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#650D0D" />
            </radialGradient>

            {/* Thumb leather gradient */}
            <linearGradient id="aliGloveThumb" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="55%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#5C0B0B" />
            </linearGradient>

            {/* Wrist cuff dark leather */}
            <linearGradient id="aliGloveCuff" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#27272A" />
              <stop offset="50%" stopColor="#18181B" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>

            {/* Strap highlight */}
            <linearGradient id="aliStrapRed" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
          </defs>

          {/* Subtle impact aura on hover */}
          <ellipse
            cx="128"
            cy="56"
            rx="82"
            ry="44"
            fill="#DC2626"
            fillOpacity="0.16"
          />

          {/* Wrist Cuff Base */}
          <path
            d="M8 31 C8 25, 13 21, 19 21 L50 21 L50 93 L19 93 C13 93, 8 89, 8 83 Z"
            fill="url(#aliGloveCuff)"
            stroke="#3F3F46"
            strokeWidth="1.5"
          />
          {/* Cuff leather strap patch */}
          <rect
            x="14"
            y="28"
            width="28"
            height="58"
            rx="3"
            fill="url(#aliStrapRed)"
            stroke="#09090B"
            strokeWidth="1.2"
          />
          {/* Cuff stitching lines */}
          <line
            x1="18"
            y1="33"
            x2="18"
            y2="81"
            stroke="#FCA5A5"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 2.5"
          />
          <line
            x1="38"
            y1="33"
            x2="38"
            y2="81"
            stroke="#FCA5A5"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 2.5"
          />
          {/* White Everlast-style trim bar */}
          <rect x="24" y="39" width="8" height="36" rx="1.5" fill="#F4F4F5" fillOpacity="0.9" />
          <line x1="28" y1="44" x2="28" y2="70" stroke="#09090B" strokeWidth="1.2" strokeOpacity="0.7" />

          {/* Main Sculpted Fist */}
          <path
            d="M46 21 C54 11, 82 6, 136 8 C176 9, 206 23, 210 49 C213 73, 192 89, 152 92 C110 95, 68 92, 46 84 Z"
            fill="url(#aliGloveBody)"
            stroke="#450A0A"
            strokeWidth="2"
          />

          {/* Upper knuckle ridge & seam */}
          <path
            d="M64 20 C96 13, 146 13, 184 23"
            stroke="#FCA5A5"
            strokeOpacity="0.42"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M68 25 C100 19, 144 19, 178 27"
            stroke="#7F1D1D"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="4 3"
          />

          {/* Curled finger crease shadow */}
          <path
            d="M158 32 C176 38, 182 56, 172 72"
            stroke="#450A0A"
            strokeOpacity="0.5"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Padded Wrist-to-Fist Seam */}
          <path
            d="M47 22 C51 42, 51 64, 47 84"
            stroke="#450A0A"
            strokeWidth="2.5"
          />
          <path
            d="M52 24 C55 43, 55 63, 52 82"
            stroke="#FCA5A5"
            strokeOpacity="0.35"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />

          {/* Tucked Thumb (overlapping bottom-left of fist) */}
          <path
            d="M54 74 C70 62, 108 64, 128 77 C137 83, 133 97, 114 102 C86 108, 56 101, 48 89 C44 83, 47 78, 54 74 Z"
            fill="url(#aliGloveThumb)"
            stroke="#450A0A"
            strokeWidth="2"
          />
          {/* Thumb specular highlight */}
          <path
            d="M64 78 C82 72, 106 74, 118 81"
            stroke="#FCA5A5"
            strokeOpacity="0.4"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Thumb inner crease */}
          <path
            d="M72 93 C92 96, 112 94, 124 88"
            stroke="#450A0A"
            strokeOpacity="0.55"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>

        {/* Centered CTA Text inside the padded fist */}
        <span
          className={`absolute inset-y-0 start-[24%] end-[7%] flex items-center justify-center font-extrabold uppercase tracking-[0.08em] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] whitespace-nowrap pb-2 ${
            isSmall ? "text-[11px]" : "text-xs md:text-sm"
          }`}
        >
          {label}
        </span>
      </span>
    </button>
  );
}
