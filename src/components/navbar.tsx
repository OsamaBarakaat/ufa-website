"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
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
      {/* Top Announcement Bar: EN/AR left, Marquee center, IG right */}
      <div className="h-9 bg-[#09090B] border-b border-white/10 text-[#F5F5F4] flex items-center justify-between px-3 sm:px-6 text-[10px] font-semibold uppercase tracking-[0.2em]">
        <button
          type="button"
          onClick={toggleLang}
          aria-label="Toggle language between English and Arabic"
          className="inline-flex items-center gap-1 hover:text-[#DC2626] transition-colors cursor-pointer shrink-0 z-10 bg-[#09090B] pe-3"
        >
          <span>{lang === "en" ? "EN" : "AR"}</span>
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
          className="hover:text-[#DC2626] transition-colors shrink-0 z-10 bg-[#09090B] ps-3"
        >
          <InstagramIcon className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Minimalist Overlaid Navbar (2-line hamburger left, centered UFA logo, clean CTA right) */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-[#09090B]/95 backdrop-blur-md border-b border-white/15 py-3"
            : "bg-gradient-to-b from-black/85 via-black/40 to-transparent py-3.5 md:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-3 items-center">
          {/* Left: Minimal 2-line Hamburger Drawer */}
          <div className="flex items-center justify-start">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <button
                    aria-label="Toggle navigation"
                    className="p-2 text-[#F5F5F4] hover:text-[#DC2626] transition-colors cursor-pointer"
                  />
                }
              >
                <svg
                  width="24"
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
                className="rounded-none bg-[#09090B] border-e border-white/15 text-[#F5F5F4] w-[300px] sm:w-[360px] p-6"
              >
                <SheetHeader className="text-start pb-3">
                  <SheetTitle className="text-xs font-bold uppercase tracking-[0.24em] text-[#DC2626]">
                    {lang === "ar" ? "القائمة" : "MENU"}
                  </SheetTitle>
                </SheetHeader>
                <Separator className="bg-white/15 mb-6" />

                <nav className="flex flex-col space-y-1">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F4] hover:text-[#DC2626]"
                  >
                    {lang === "ar" ? "الرئيسية" : "Home"}
                  </Link>
                  <Link
                    href="/#programs"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F4] hover:text-[#DC2626]"
                  >
                    {lang === "ar" ? "البرامج التدريبية" : "Programs"}
                  </Link>
                  <div className="ps-3 border-s border-[#DC2626] my-2 space-y-1.5">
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
                    href="/#team"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F4] hover:text-[#DC2626]"
                  >
                    {lang === "ar" ? "فريق التدريب" : "Our Team"}
                  </Link>
                  <Link
                    href="/#location"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F4] hover:text-[#DC2626]"
                  >
                    {lang === "ar" ? "الموقع والأسئلة" : "Location & FAQ"}
                  </Link>
                  <Link
                    href="/#founder"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F4] hover:text-[#DC2626]"
                  >
                    {lang === "ar" ? "الشريك المؤسس — كابتن عجمي" : "Co-Founder — Coach Agamy"}
                  </Link>
                </nav>

                <div className="mt-8 space-y-3">
                  <BookingDialog
                    triggerLabel={lang === "ar" ? "احجز حصة مجانية" : "Book a Free Trial"}
                    triggerClassName="w-full justify-center bg-[#DC2626] hover:bg-[#991B1B] text-white"
                  />
                  <button
                    type="button"
                    onClick={toggleLang}
                    className="w-full py-2.5 border border-white/25 text-xs uppercase tracking-[0.16em] text-[#A1A1AA] hover:text-white cursor-pointer"
                  >
                    {lang === "en" ? "التبديل إلى العربية (AR)" : "Switch to English (EN)"}
                  </button>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Center: UFA Logo (single instance, no text beside it) */}
          <div className="flex items-center justify-center">
            <Link href="/" className="focus:outline-none">
              <UfaLogo />
            </Link>
          </div>

          {/* Right: Free Trial CTA */}
          <div className="flex items-center justify-end gap-3">
            <BookingDialog
              triggerLabel={lang === "ar" ? "تجربة مجانية" : "Free Trial"}
              triggerVariant="outline"
              triggerClassName="border-white/40 bg-black/40 hover:bg-[#DC2626] hover:border-[#DC2626] text-[#F5F5F4] px-3.5 py-2 md:px-5 md:py-2.5 text-[10px] md:text-[11px]"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
