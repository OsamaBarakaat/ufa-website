import React from "react";
import Image from "next/image";
import { ACADEMY_INFO } from "@/data/academy";

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

interface UfaLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function UfaLogo({ className = "", showWordmark = false }: UfaLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className="relative h-11 w-11 md:h-12 md:w-12 shrink-0">
        <Image
          src={ACADEMY_INFO.logoPath}
          alt="UFA Academy Logo"
          fill
          sizes="48px"
          className="object-contain drop-shadow-[0_2px_10px_rgba(249,115,22,0.3)]"
          priority
        />
      </div>
      {showWordmark && (
        <div className="hidden sm:flex flex-col leading-none">
          <span className="font-display text-base md:text-lg font-bold tracking-[0.14em] text-white uppercase">
            UFA
          </span>
          <span className="text-[9px] font-semibold tracking-[0.2em] text-[#F97316] uppercase">
            FIGHT ACADEMY
          </span>
        </div>
      )}
    </div>
  );
}
