"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { useSiteData } from "@/components/site-data-provider";

export function ProgramsSection() {
  const { lang } = useLanguage();
  const { programs } = useSiteData();

  return (
    <section
      id="programs"
      className="py-16 md:py-24 bg-[#F4F4F5] text-[#09090B] border-b border-black/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Clean Header (no "TRAIN WITH PURPOSE / تدرب بهدف واضح") */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/15 pb-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#09090B]">
              {lang === "ar" ? "البرامج التدريبية" : "Our Disciplines"}
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#3F3F46] max-w-md leading-relaxed">
            {lang === "ar"
              ? "سبعة برامج قتالية متخصصة — الأطفال، MMA، الكيك بوكسينج، الملاكمة، الجوجيتسو، السيدات والمصارعة."
              : "Seven structured combat programs—Kids, MMA, Kickboxing, Boxing, Jiu-Jitsu, Ladies, and Wrestling."}
          </p>
        </div>

        {/* Clickable Program Cards Grid (no "Explore / عرض البرنامج" button) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {programs.map((program) => (
            <Link
              key={program.slug}
              href={`/programs/${program.slug}`}
              className="group flex flex-col space-y-4 cursor-pointer"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-black/20 bg-[#09090B]">
                <Image
                  src={program.image}
                  alt={lang === "ar" ? program.nameAr : program.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center ufa-photo-grade transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 ufa-photo-overlay" />

                <div className="absolute top-4 start-4">
                  <span className="px-2.5 py-1 bg-[#09090B]/90 border border-[#F97316]/70 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                    0{program.priority}
                  </span>
                </div>

                <div className="absolute bottom-5 inset-x-5 space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F97316]">
                    {lang === "ar" ? program.ageOrFocusAr : program.ageOrFocus}
                  </p>
                  <p className="font-serif text-lg sm:text-xl font-bold text-white leading-snug">
                    {lang === "ar" ? program.taglineAr : program.tagline}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-serif text-2xl font-extrabold uppercase tracking-tight text-[#09090B] group-hover:text-[#EA580C] transition-colors">
                  {lang === "ar" ? program.nameAr : program.name}
                </h3>
                <p className="text-sm text-[#3F3F46] leading-relaxed">
                  {lang === "ar"
                    ? program.shortDescriptionAr
                    : program.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
