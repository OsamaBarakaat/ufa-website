"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Images,
  Play,
  Users,
} from "lucide-react";
import type { Program } from "@/data/academy";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BookingDialog } from "@/components/booking-dialog";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/language-provider";

interface ProgramDetailClientProps {
  program: Program;
  otherPrograms: Program[];
}

export function ProgramDetailClient({
  program,
  otherPrograms,
}: ProgramDetailClientProps) {
  const { lang } = useLanguage();
  const [activeImage, setActiveImage] = useState(0);

  const name = lang === "ar" ? program.nameAr : program.name;
  const eyebrow = lang === "ar" ? program.eyebrowAr : program.eyebrow;
  const tagline = lang === "ar" ? program.taglineAr : program.tagline;
  const fullDesc = lang === "ar" ? program.fullDescriptionAr : program.fullDescription;
  const ageOrFocus = lang === "ar" ? program.ageOrFocusAr : program.ageOrFocus;
  const intensity = lang === "ar" ? program.intensityAr : program.intensity;
  const leadCoach = lang === "ar" ? program.leadCoachAr : program.leadCoach;
  const benefits = lang === "ar" ? program.benefitsAr : program.benefits;
  const selectedPhoto = program.gallery[activeImage] ?? {
    src: program.image,
    caption: program.name,
    captionAr: program.nameAr,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-white overflow-x-clip">
      <Navbar />

      <main className="flex-1 pt-24 md:pt-28">
        {/* Program Hero Banner */}
        <section className="relative border-b border-white/15 bg-[#121215]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Link
                href="/#programs"
                className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1A1AA] hover:text-[#F97316] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                {lang === "ar" ? "العودة لجميع البرامج" : "Back to All Programs"}
              </Link>

              <div className="flex flex-wrap items-center gap-2.5">
                <Badge className="rounded-none bg-[#F97316] text-[#09090B] border-0 uppercase tracking-[0.18em] text-[10px] px-3 py-1.5 font-bold">
                  {eyebrow}
                </Badge>
                <Badge className="rounded-none bg-black border border-[#F97316]/60 text-[#F97316] uppercase tracking-[0.16em] text-[10px] px-3 py-1.5">
                  {ageOrFocus}
                </Badge>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.03]">
                {name}
              </h1>

              <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-[#F97316]">
                {tagline}
              </p>

              <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed max-w-2xl">
                {fullDesc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 border border-white/15 bg-[#09090B] space-y-1">
                  <Users className="h-4 w-4 text-[#F97316]" />
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                    {lang === "ar" ? "الفئة المستهدفة" : "WHO IT'S FOR"}
                  </p>
                  <p className="text-xs font-semibold text-white">{ageOrFocus}</p>
                </div>
                <div className="p-4 border border-white/15 bg-[#09090B] space-y-1">
                  <Clock className="h-4 w-4 text-[#F97316]" />
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                    {lang === "ar" ? "مستوى الشدة" : "INTENSITY"}
                  </p>
                  <p className="text-xs font-semibold text-white">{intensity}</p>
                </div>
                <div className="p-4 border border-white/15 bg-[#09090B] space-y-1">
                  <Calendar className="h-4 w-4 text-[#F97316]" />
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                    {lang === "ar" ? "المدرب المسؤول" : "LEAD COACH"}
                  </p>
                  <p className="text-xs font-semibold text-white">{leadCoach}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <BookingDialog
                  triggerLabel={
                    lang === "ar"
                      ? `احجز تجربة مجانية (${name})`
                      : `Book Free ${name} Trial`
                  }
                  defaultProgram={name}
                  triggerClassName="bg-[#F97316] hover:bg-[#EA580C] text-[#09090B] font-bold px-7 py-4"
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

            {/* Right Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] w-full border border-white/20 overflow-hidden bg-[#09090B]">
                <Image
                  src={program.image}
                  alt={name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center ufa-photo-grade"
                />
                <div className="absolute inset-0 ufa-photo-overlay" />
              </div>
            </div>
          </div>
        </section>

        {/* Program Training Video & Photo Gallery */}
        <section className="py-16 md:py-20 bg-[#09090B] border-b border-white/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#F97316]">
                {lang === "ar" ? "داخل الحصة التدريبية" : "INSIDE THE TRAINING"}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                {lang === "ar" ? "فيديو وصور البرنامج" : "Program Video & Gallery"}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Program Video */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{lang === "ar" ? "فيديو التدريب" : "Training Highlights"}</span>
                </div>
                <div className="relative aspect-video w-full border border-white/15 bg-black overflow-hidden">
                  <video
                    controls
                    muted
                    loop
                    playsInline
                    poster={program.image}
                    className="h-full w-full object-cover"
                  >
                    <source src={program.videoUrl} type="video/mp4" />
                  </video>
                </div>
              </div>

              {/* Program Photo Gallery */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
                  <Images className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "معرض الصور" : "Photo Gallery"}</span>
                </div>

                <div className="relative aspect-video w-full border border-white/15 bg-[#121215] overflow-hidden">
                  <Image
                    src={selectedPhoto.src}
                    alt={lang === "ar" ? selectedPhoto.captionAr : selectedPhoto.caption}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center ufa-photo-grade"
                  />
                  <div className="absolute inset-0 ufa-photo-overlay" />
                  <p className="absolute bottom-3 inset-x-4 text-xs font-semibold text-white">
                    {lang === "ar" ? selectedPhoto.captionAr : selectedPhoto.caption}
                  </p>
                </div>

                <div className="grid grid-cols-4 gap-2.5">
                  {program.gallery.map((item, idx) => (
                    <button
                      key={`${item.src}-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      className={`relative aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                        activeImage === idx
                          ? "border-[#F97316] ring-1 ring-[#F97316]"
                          : "border-white/15 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={item.src}
                        alt={lang === "ar" ? item.captionAr : item.caption}
                        fill
                        sizes="180px"
                        className="object-cover object-center"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Class Structure & Benefits */}
        <section className="py-16 md:py-20 bg-[#121215] border-b border-white/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Class Structure */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F97316]">
                  {lang === "ar" ? "كيف تسير كل حصة" : "HOW EVERY SESSION RUNS"}
                </p>
                <h2 className="font-serif text-3xl font-extrabold uppercase tracking-tight">
                  {lang === "ar" ? "نظام الحصة التدريبية" : "Class Structure"}
                </h2>
              </div>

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

            {/* Benefits + Weekly Schedule */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F97316]">
                  {lang === "ar" ? "مميزات البرنامج" : "KEY BENEFITS"}
                </p>
                <div className="space-y-3">
                  {benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="p-4 border border-white/15 bg-[#09090B] flex items-start gap-3"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#F97316] shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F97316]">
                  {lang === "ar" ? "مواعيد التدريب" : "WEEKLY SCHEDULE"}
                </p>
                <div className="border border-white/15 bg-[#09090B] divide-y divide-white/10">
                  {program.schedule.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 flex items-center justify-between gap-4 text-xs"
                    >
                      <div>
                        <p className="font-bold text-white">
                          {lang === "ar" ? item.dayAr : item.day}
                        </p>
                        <p className="text-[#A1A1AA]">
                          {lang === "ar" ? item.levelAr : item.level}
                        </p>
                      </div>
                      <span dir="ltr" className="font-mono text-[#F97316] font-semibold">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Explore Other Programs */}
        <section className="py-14 bg-[#09090B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-extrabold uppercase tracking-tight text-white">
                {lang === "ar" ? "برامج أخرى في UFA" : "Other UFA Disciplines"}
              </h2>
            </div>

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
