"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PROGRAMS } from "@/data/academy";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";

export function ProgramsSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="programs"
      className="py-16 md:py-24 bg-[#EAEAE6] text-[#09090B] border-b border-black/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Split Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/15 pb-8">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#DC2626]">
              {lang === "ar" ? "تدرب بهدف واضح" : "TRAIN WITH PURPOSE"}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#09090B]">
              {lang === "ar" ? "البرامج التدريبية" : "Our Disciplines"}
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#3F3F46] max-w-md leading-relaxed">
            {lang === "ar"
              ? "سبعة برامج قتالية متخصصة — الأطفال، MMA، الكيك بوكسينج، الملاكمة، الجوجيتسو، السيدات والمصارعة."
              : "Seven structured combat programs—Kids, MMA, Kickboxing, Boxing, Jiu-Jitsu, Ladies, and Wrestling—taught with zero shortcuts."}
          </p>
        </div>

        {/* Balanced 6-Card Grid in Priority Order */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROGRAMS.map((program) => (
            <article key={program.slug} className="group flex flex-col space-y-4">
              {/* 3:4 Sharp Portrait with Red Dragon Filter */}
              <Link
                href={`/programs/${program.slug}`}
                className="relative aspect-[3/4] w-full overflow-hidden border border-black/20 bg-[#09090B] block"
              >
                <Image
                  src={program.image}
                  alt={lang === "ar" ? program.nameAr : program.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center red-dragon-img transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 red-dragon-overlay" />

                <div className="absolute top-4 start-4">
                  <span className="px-2.5 py-1 bg-[#09090B]/90 border border-[#DC2626]/60 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                    0{program.priority}
                  </span>
                </div>

                <div className="absolute bottom-5 inset-x-5 space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DC2626]">
                    {lang === "ar" ? program.ageOrFocusAr : program.ageOrFocus}
                  </p>
                  <p className="font-serif text-lg sm:text-xl font-bold text-[#F5F5F4] leading-snug">
                    {lang === "ar" ? program.taglineAr : program.tagline}
                  </p>
                </div>
              </Link>

              {/* Beneath Card: Serif Title, Short Copy & Rectangular Outlined CTA */}
              <div className="flex flex-col flex-1 justify-between space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-2xl font-extrabold uppercase tracking-tight text-[#09090B]">
                    {lang === "ar" ? program.nameAr : program.name}
                  </h3>
                  <p className="text-sm text-[#3F3F46] leading-relaxed">
                    {lang === "ar"
                      ? program.shortDescriptionAr
                      : program.shortDescription}
                  </p>
                </div>

                <div>
                  <Link href={`/programs/${program.slug}`}>
                    <Button
                      variant="outline"
                      className="rounded-none border-[#09090B] bg-transparent hover:bg-[#DC2626] hover:border-[#DC2626] hover:text-white text-[#09090B] uppercase tracking-[0.14em] font-semibold text-[11px] px-5 py-3 h-auto cursor-pointer"
                    >
                      {lang === "ar" ? "عرض البرنامج" : `Explore ${program.name}`}
                      <ArrowRight className="ms-2 h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
