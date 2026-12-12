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
}

export function UfaLogo({ className = "" }: UfaLogoProps) {
  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <div className="relative h-10 w-10 md:h-12 md:w-12 overflow-hidden bg-transparent shrink-0">
        <Image
          src={ACADEMY_INFO.logoPath}
          alt="UFA Academy Logo"
          fill
          sizes="48px"
          className="object-contain"
        />
      </div>
    </div>
  );
}
