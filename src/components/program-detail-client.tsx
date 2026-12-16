"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Program } from "@/data/academy";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BookingDialog } from "@/components/booking-dialog";
import { MediaGallery } from "@/components/media-gallery";
import { useLanguage } from "@/components/language-provider";
import { useSiteData } from "@/components/site-data-provider";

interface ProgramDetailClientProps {
  program: Program;
  otherPrograms: Program[];
}

export function ProgramDetailClient({
  program: initialProgram,
  otherPrograms: initialOtherPrograms,
}: ProgramDetailClientProps) {
  const { lang } = useLanguage();
  const { programs, loaded } = useSiteData();

  if (!loaded) {
    return (
      <div className="min-h-screen flex flex-col bg-[#09090B] text-white overflow-x-clip">
        <Navbar />
        <main className="flex-1 pt-20 md:pt-24 animate-pulse">
          <div className="w-full h-[46vh] min-h-[320px] md:h-[75vh] md:min-h-[520px] bg-zinc-900 border-b border-white/15" />
          <div className="py-10 md:py-14 bg-[#121215] border-b border-white/15">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
              <div className="h-5 w-1/3 bg-zinc-800 rounded" />
              <div className="h-4 w-2/3 bg-zinc-800/70 rounded" />
            </div>
          </div>
          <div className="py-14 md:py-18 bg-[#09090B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="aspect-[4/3] bg-zinc-900 border border-white/10" />
              <div className="aspect-[4/3] bg-zinc-900 border border-white/10" />
              <div className="aspect-[4/3] bg-zinc-900 border border-white/10 hidden sm:block" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const program =
    programs.find((p) => p.slug === initialProgram.slug) ?? initialProgram;
  const otherPrograms =
    programs.length > 1
      ? programs.filter((p) => p.slug !== program.slug)
      : initialOtherPrograms;

  const name = lang === "ar" ? program.nameAr : program.name;
  const eyebrow = lang === "ar" ? program.eyebrowAr : program.eyebrow;
  const tagline = lang === "ar" ? program.taglineAr : program.tagline;
  const fullDesc = lang === "ar" ? program.fullDescriptionAr : program.fullDescription;

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-white overflow-x-clip">
      <Navbar />

      <main className="flex-1 pt-20 md:pt-24">
        {/* Full-Width Program Hero Image Banner */}
        <section className="relative w-full h-[46vh] min-h-[320px] md:h-[75vh] md:min-h-[520px] overflow-hidden bg-black border-b border-white/15">
          <Image
            src={program.image}
            alt={name}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center ufa-photo-grade"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-black/30 to-black/55" />

          <div className="pointer-events-none absolute bottom-6 inset-x-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
              <Link
                href="/#programs"
                className="pointer-events-auto inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4D4D8] hover:text-[#F97316] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                {lang === "ar" ? "العودة لجميع البرامج" : "Back to All Programs"}
              </Link>

              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F97316]">
                {eyebrow}
              </p>

              <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.03]">
                {name}
              </h1>
            </div>
          </div>
        </section>

        {/* Program Intro & Boxing Glove CTA */}
        <section className="py-10 md:py-14 bg-[#121215] border-b border-white/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-3xl">
              <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.12em] text-[#F97316]">
                {tagline}
              </p>
              <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                {fullDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <BookingDialog
                triggerVariant="glove"
                triggerLabel={lang === "ar" ? "احجز الآن" : "Book Now"}
                defaultProgram={name}
              />
              <BookingDialog
                triggerLabel={
                  lang === "ar" ? "احجز تدريب خاص 1-on-1" : "Book 1-on-1 Session"
                }
                mode="private"
                triggerVariant="outline"
                triggerClassName="border-white/35 text-white hover:bg-white hover:text-[#09090B] px-6 py-4"
              />
            </div>
          </div>
        </section>

        {/* Auto-Scrolling Program Photo Gallery with Zoom-in Hover & Lightbox */}
        <section className="py-14 md:py-18 bg-[#09090B] border-b border-white/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <MediaGallery
              photos={program.gallery}
              title="Program Gallery"
              titleAr="صور التدريب"
            />
          </div>
        </section>

        {/* Class Structure & Weekly Schedule only */}
        <section className="py-16 md:py-20 bg-[#121215] border-b border-white/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Class Structure (no eyebrow text above) */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-serif text-3xl font-extrabold uppercase tracking-tight">
                {lang === "ar" ? "نظام الحصة التدريبية" : "Class Structure"}
              </h2>

              <div className="space-y-4">
                {program.classStructure.map((block, idx) => (
                  <div
                    key={idx}
                    className="p-6 border border-white/15 bg-[#09090B] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-serif text-lg font-bold uppercase text-white">
                        {lang === "ar" ? block.phaseAr : block.phase}
                      </h3>
                      <span className="px-2.5 py-1 border border-[#F97316]/50 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F97316] shrink-0">
                        {lang === "ar" ? block.durationAr : block.duration}
                      </span>
                    </div>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {lang === "ar" ? block.detailsAr : block.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Schedule */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-serif text-3xl font-extrabold uppercase tracking-tight">
                {lang === "ar" ? "مواعيد التدريب" : "Weekly Schedule"}
              </h2>
              <div className="border border-white/15 bg-[#09090B] divide-y divide-white/10">
                {program.schedule.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 flex items-center justify-between gap-4 text-sm"
                  >
                    <div>
                      <p className="font-bold text-white">
                        {lang === "ar" ? item.dayAr : item.day}
                      </p>
                      <p className="text-xs text-[#A1A1AA] mt-0.5">
                        {lang === "ar" ? item.levelAr : item.level}
                      </p>
                    </div>
                    <span dir="ltr" className="font-mono text-xs text-[#F97316] font-semibold">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Explore Other Programs */}
        <section className="py-14 bg-[#09090B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-serif text-2xl font-extrabold uppercase tracking-tight text-white">
              {lang === "ar" ? "برامج أخرى في UFA" : "Other UFA Disciplines"}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherPrograms.map((p) => (
                <Link
                  key={p.slug}
                  href={`/programs/${p.slug}`}
                  className="p-5 border border-white/15 bg-[#121215] hover:border-[#F97316] transition-colors flex items-center justify-between gap-4 group"
                >
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
                      {lang === "ar" ? p.eyebrowAr : p.eyebrow}
                    </p>
                    <p className="font-serif text-lg font-bold text-white mt-1">
                      {lang === "ar" ? p.nameAr : p.name}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F97316] rtl:rotate-180 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
