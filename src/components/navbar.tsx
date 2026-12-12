"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Globe } from "lucide-react";
import { UfaLogo, InstagramIcon } from "@/components/ufa-logo";
import { BookingDialog } from "@/components/booking-dialog";
import { useLanguage } from "@/components/language-provider";
import { ACADEMY_INFO, PROGRAMS } from "@/data/academy";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const announcement =
    lang === "ar"
      ? `${ACADEMY_INFO.taglineAr} — نادي مدينة 6 أكتوبر بوابة 7`
      : `${ACADEMY_INFO.tagline} — 6 OF OCTOBER CITY CLUB - GATE 7`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Announcement Bar */}
      <div className="h-9 bg-[#09090B] border-b border-white/10 text-white flex items-center justify-between px-3 sm:px-6 text-[10px] font-semibold uppercase tracking-[0.18em]">
        <button
          type="button"
          onClick={toggleLang}
          aria-label={
            lang === "ar"
              ? "تغيير اللغة إلى الإنجليزية"
              : "Toggle language between English and Arabic"
          }
          className="inline-flex items-center gap-1.5 hover:text-[#F97316] transition-colors cursor-pointer shrink-0 z-10 bg-[#09090B] pe-3"
        >
          <Globe className="h-3 w-3 text-[#F97316]" />
          <span>{lang === "en" ? "العربية" : "EN"}</span>
          <ChevronDown className="h-3 w-3" />
        </button>

        <div className="flex-1 overflow-hidden mx-2">
          <div className="animate-marquee flex items-center gap-10">
            <span className="whitespace-nowrap">{announcement}</span>
            <span className="whitespace-nowrap">{announcement}</span>
            <span className="whitespace-nowrap">{announcement}</span>
            <span className="whitespace-nowrap">{announcement}</span>
          </div>
        </div>

        <a
          href={ACADEMY_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="UFA Academy Instagram"
          className="hover:text-[#F97316] transition-colors shrink-0 z-10 bg-[#09090B] ps-3"
        >
          <InstagramIcon className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Header: Logo on the Side (Start), Clean Nav Links, CTA + Menu at End */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-[#09090B]/95 backdrop-blur-md border-b border-white/15 py-2.5"
            : "bg-gradient-to-b from-black/90 via-black/45 to-transparent py-3 md:py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Start: Side-aligned UFA PNG Logo */}
          <Link
            href="/"
            aria-label={lang === "ar" ? "أكاديمية UFA الرئيسية" : "UFA Academy Home"}
            className="shrink-0"
          >
            <UfaLogo showWordmark />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            <Link
              href="/#programs"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90 hover:text-[#F97316] transition-colors"
            >
              {lang === "ar" ? "البرامج" : "Programs"}
            </Link>
            <Link
              href="/#facilities"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90 hover:text-[#F97316] transition-colors"
            >
              {lang === "ar" ? "الأكاديمية" : "Academy"}
            </Link>
            <Link
              href="/#team"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90 hover:text-[#F97316] transition-colors"
            >
              {lang === "ar" ? "المدربون" : "Coaches"}
            </Link>
            <Link
              href="/#faq"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90 hover:text-[#F97316] transition-colors"
            >
              {lang === "ar" ? "الأسئلة" : "FAQ"}
            </Link>
            <Link
              href="/#location"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90 hover:text-[#F97316] transition-colors"
            >
              {lang === "ar" ? "الموقع" : "Location"}
            </Link>
          </nav>

          {/* End: CTA Button + Drawer Menu */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <BookingDialog
              triggerLabel={lang === "ar" ? "احجز الآن" : "Book Trial"}
              triggerClassName="bg-[#F97316] hover:bg-[#EA580C] text-[#09090B] font-bold px-3.5 py-2 md:px-5 md:py-2.5 text-[10px] md:text-xs"
            />

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <button
                    aria-label={lang === "ar" ? "فتح القائمة" : "Toggle navigation"}
                    className="p-2 text-white hover:text-[#F97316] transition-colors cursor-pointer border border-white/15 bg-black/40"
                  />
                }
              >
                <svg
                  width="22"
                  height="14"
                  viewBox="0 0 24 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <line x1="0" y1="2" x2="24" y2="2" stroke="currentColor" strokeWidth="1.75" />
                  <line x1="0" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="1.75" />
                </svg>
              </SheetTrigger>
              <SheetContent
                side={lang === "ar" ? "right" : "left"}
                className="rounded-none bg-[#09090B] border-e border-white/15 text-white w-[300px] sm:w-[360px] p-6"
              >
                <SheetHeader className="text-start pb-3">
                  <SheetTitle className="text-xs font-bold uppercase tracking-[0.24em] text-[#F97316]">
                    {lang === "ar" ? "القائمة" : "MENU"}
                  </SheetTitle>
                </SheetHeader>
                <Separator className="bg-white/15 mb-6" />

                <nav className="flex flex-col space-y-1">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:text-[#F97316]"
                  >
                    {lang === "ar" ? "الرئيسية" : "Home"}
                  </Link>
                  <Link
                    href="/#programs"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:text-[#F97316]"
                  >
                    {lang === "ar" ? "البرامج التدريبية" : "Programs"}
                  </Link>
                  <div className="ps-3 border-s border-[#F97316] my-2 space-y-1.5">
                    {PROGRAMS.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/programs/${p.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1.5 text-xs uppercase tracking-[0.12em] text-[#A1A1AA] hover:text-white"
                      >
                        {lang === "ar" ? p.nameAr : p.name}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/#facilities"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:text-[#F97316]"
                  >
                    {lang === "ar" ? "مرافق الأكاديمية" : "Academy Facilities"}
                  </Link>
                  <Link
                    href="/#team"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:text-[#F97316]"
                  >
                    {lang === "ar" ? "فريق التدريب" : "Our Team"}
                  </Link>
                  <Link
                    href="/#faq"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:text-[#F97316]"
                  >
                    {lang === "ar" ? "الأسئلة الشائعة" : "FAQ"}
                  </Link>
                  <Link
                    href="/#location"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:text-[#F97316]"
                  >
                    {lang === "ar" ? "موقع الأكاديمية" : "Location"}
                  </Link>
                  <Link
                    href="/#founder"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:text-[#F97316]"
                  >
                    {lang === "ar" ? "الشريك المؤسس" : "Co-Founder"}
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
