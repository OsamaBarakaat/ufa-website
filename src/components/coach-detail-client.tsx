"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Award } from "lucide-react";
import type { TeamSlide } from "@/data/academy";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BookingDialog } from "@/components/booking-dialog";
import { MediaGallery } from "@/components/media-gallery";
import { useLanguage } from "@/components/language-provider";
import { useSiteData } from "@/components/site-data-provider";

interface CoachDetailClientProps {
  coach: TeamSlide;
  otherCoaches: TeamSlide[];
}

export function CoachDetailClient({
  coach: initialCoach,
  otherCoaches: initialOtherCoaches,
}: CoachDetailClientProps) {
  const { lang } = useLanguage();
  const { coaches, loaded } = useSiteData();

  if (!loaded) {
    return (
      <div className="min-h-screen flex flex-col bg-[#09090B] text-white overflow-x-clip">
        <Navbar />
        <main className="flex-1 pt-20 md:pt-24 animate-pulse">
          <div className="w-full h-[46vh] min-h-[320px] md:h-[72vh] md:min-h-[500px] bg-zinc-900 border-b border-white/15" />
          <div className="py-14 md:py-20 bg-[#121215] border-b border-white/15">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-4 aspect-[3/4] w-full bg-zinc-800/80 border border-white/10" />
              <div className="lg:col-span-8 space-y-5">
                <div className="h-5 w-3/4 bg-zinc-800 rounded" />
                <div className="h-5 w-2/3 bg-zinc-800/70 rounded" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="h-14 bg-zinc-900 border border-white/10" />
                  <div className="h-14 bg-zinc-900 border border-white/10" />
                </div>
              </div>
            </div>
          </div>
          <div className="py-14 md:py-20 bg-[#09090B]">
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

  const coach =
    coaches.find((c) => c.id === initialCoach.id) ?? initialCoach;
  const otherCoaches =
    coaches.length > 1
      ? coaches.filter((c) => c.id !== coach.id)
      : initialOtherCoaches;

  const name = lang === "ar" ? coach.nameAr : coach.name;
  const discipline = lang === "ar" ? coach.disciplineAr : coach.discipline;
  const bio = lang === "ar" ? coach.bioAr : coach.bio;
  const credentials = lang === "ar" ? coach.credentialsAr : coach.credentials;

  const galleryPhotos = coach.gallery.map((src) => ({
    src,
    caption: coach.name,
    captionAr: coach.nameAr,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-white overflow-x-clip">
      <Navbar />

      <main className="flex-1 pt-20 md:pt-24">
        {/* Full-Width Auto-Playing Coach Intro Video */}
        <section className="relative w-full h-[46vh] min-h-[320px] md:h-[72vh] md:min-h-[500px] overflow-hidden bg-black border-b border-white/15">
          <video
            key={coach.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            controls
            poster={coach.image}
            className="h-full w-full object-cover object-center"
          >
            <source src={coach.videoUrl} type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-black/25 to-black/50" />

          <div className="pointer-events-none absolute bottom-6 inset-x-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
              <Link
                href="/#team"
                className="pointer-events-auto inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4D4D8] hover:text-[#F97316] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                {lang === "ar" ? "العودة لفريق التدريب" : "Back to Our Team"}
              </Link>
              <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white">
                {name}
              </h1>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F97316]">
                {discipline}
              </p>
            </div>
          </div>
        </section>

        {/* Coach Bio, Portrait & Credentials */}
        <section className="py-14 md:py-20 bg-[#121215] border-b border-white/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/20 bg-black">
                <Image
                  src={coach.image}
                  alt={name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-base sm:text-lg text-[#E4E4E7] leading-relaxed max-w-2xl">
                {bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {credentials.map((cred) => (
                  <div
                    key={cred}
                    className="p-4 border border-white/15 bg-[#09090B] flex items-center gap-3"
                  >
                    <Award className="h-4 w-4 text-[#F97316] shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-white/90">
                      {cred}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <BookingDialog
                  triggerVariant="glove"
                  triggerLabel={lang === "ar" ? "احجز الآن" : "Book Now"}
                  defaultProgram={name}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Coach Photo Gallery (Auto-scroll + Zoom-in on hover + Click to enlarge) */}
        <section className="py-14 md:py-20 bg-[#09090B] border-b border-white/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <MediaGallery photos={galleryPhotos} />
          </div>
        </section>

        {/* Other Coaches */}
        <section className="py-14 bg-[#121215]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-serif text-2xl font-extrabold uppercase tracking-tight text-white">
              {lang === "ar" ? "مدربون آخرون" : "Other Coaches"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherCoaches.map((c) => (
                <Link
                  key={c.id}
                  href={`/coaches/${c.id}`}
                  className="p-5 border border-white/15 bg-[#09090B] hover:border-[#F97316] transition-colors flex items-center justify-between gap-4 group"
                >
                  <div>
                    <p className="font-serif text-lg font-bold text-white">
                      {lang === "ar" ? c.nameAr : c.name}
                    </p>
                    <p className="text-xs text-[#A1A1AA] line-clamp-1 mt-1">
                      {lang === "ar" ? c.disciplineAr : c.discipline}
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
