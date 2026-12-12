"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Award, ChevronLeft, ChevronRight, Images, Play } from "lucide-react";
import { TEAM_SLIDES, type TeamSlide } from "@/data/academy";
import { useLanguage } from "@/components/language-provider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function CoachesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [selectedCoach, setSelectedCoach] = useState<TeamSlide | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const { lang } = useLanguage();

  // Seamless infinite auto-scroll with LTR internal track so RTL never breaks scrollLeft
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let animationId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 52;

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!paused && !selectedCoach && el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += speedPxPerSec * dt;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }
      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, [paused, selectedCoach]);

  const scrollManual = (direction: "left" | "right") => {
    const el = containerRef.current;
    if (!el) return;
    const step = Math.max(300, el.clientWidth * 0.6);
    const halfWidth = el.scrollWidth / 2;

    if (direction === "left" && el.scrollLeft <= 10 && halfWidth > 0) {
      el.scrollLeft = halfWidth;
    }
    el.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  const openCoach = (coach: TeamSlide) => {
    setSelectedCoach(coach);
    setActivePhotoIndex(0);
  };

  const loopedSlides = [...TEAM_SLIDES, ...TEAM_SLIDES];

  return (
    <section
      id="team"
      className="py-16 md:py-24 bg-[#F4F4F5] text-[#09090B] border-b border-black/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#EA580C]">
            {lang === "ar" ? "أبطال ومدربو الأكاديمية" : "MEET THE COACHES"}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#09090B]">
            {lang === "ar" ? "فريق التدريب" : "OUR TEAM"}
          </h2>
          <p className="text-xs sm:text-sm text-[#52525B]">
            {lang === "ar"
              ? "اضغط على أي كابتن لمشاهدة فيديو التدريب والصور الخاصة به."
              : "Click any coach to watch their training video and browse their photo gallery."}
          </p>
        </div>

        {/* Keep button group dir="ltr" so Left arrow always scrolls left and Right arrow always scrolls right */}
        <div dir="ltr" className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollManual("left")}
            aria-label={lang === "ar" ? "تمرير لليسار" : "Scroll team left"}
            className="h-10 w-10 border border-black/25 bg-white text-[#09090B] hover:bg-[#F97316] hover:border-[#F97316] hover:text-[#09090B] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollManual("right")}
            aria-label={lang === "ar" ? "تمرير لليمين" : "Scroll team right"}
            className="h-10 w-10 border border-black/25 bg-white text-[#09090B] hover:bg-[#F97316] hover:border-[#F97316] hover:text-[#09090B] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Single Horizontal Row — Infinite Auto-Scroll + Click for Video & Photos */}
      <div
        ref={containerRef}
        dir="ltr"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex flex-row flex-nowrap w-max gap-4 px-4 sm:px-6 lg:px-8">
          {loopedSlides.map((slide, index) => (
            <button
              key={`${slide.id}-${index}`}
              type="button"
              onClick={() => openCoach(slide)}
              className="relative shrink-0 w-[72vw] sm:w-[42vw] md:w-[30vw] lg:w-[23vw] aspect-[3/4] overflow-hidden bg-[#09090B] border border-black/20 group text-start cursor-pointer"
            >
              <Image
                src={slide.image}
                alt={lang === "ar" ? slide.nameAr : slide.name}
                fill
                sizes="(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 23vw"
                className="object-cover object-top ufa-photo-grade transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 ufa-photo-overlay" />

              {/* Top Media Indicator */}
              <div
                dir={lang === "ar" ? "rtl" : "ltr"}
                className="absolute top-3.5 start-3.5 flex items-center gap-1.5"
              >
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-black/85 border border-[#F97316]/70 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F97316]">
                  <Play className="h-2.5 w-2.5 fill-current" />
                  {lang === "ar" ? "فيديو وصور" : "Video & Photos"}
                </span>
              </div>

              {/* Bottom Overlaid Name & Discipline */}
              <div
                dir={lang === "ar" ? "rtl" : "ltr"}
                className="absolute bottom-5 inset-x-5 space-y-1"
              >
                <h3 className="font-serif text-lg sm:text-xl font-extrabold text-white leading-tight group-hover:text-[#F97316] transition-colors">
                  {lang === "ar" ? slide.nameAr : slide.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#E4E4E7] leading-snug line-clamp-2">
                  {lang === "ar" ? slide.disciplineAr : slide.discipline}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Coach Intro Video + Personal Photo Gallery Modal */}
      <Dialog
        open={Boolean(selectedCoach)}
        onOpenChange={(open) => {
          if (!open) setSelectedCoach(null);
        }}
      >
        <DialogContent className="rounded-none bg-[#09090B] border border-white/20 text-white sm:max-w-3xl max-h-[90vh] overflow-y-auto p-5 sm:p-7">
          {selectedCoach && (
            <div className="space-y-6">
              <DialogHeader className="text-start space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#F97316]">
                  {lang === "ar" ? "ملف المدرب • فيديو وصور" : "COACH PROFILE • VIDEO & GALLERY"}
                </p>
                <DialogTitle className="font-serif text-2xl sm:text-3xl font-extrabold uppercase text-white">
                  {lang === "ar" ? selectedCoach.nameAr : selectedCoach.name}
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-[#D4D4D8]">
                  {lang === "ar" ? selectedCoach.disciplineAr : selectedCoach.discipline}
                </DialogDescription>
              </DialogHeader>

              {/* Intro Training Video */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
                  <span className="inline-flex items-center gap-1.5">
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {lang === "ar" ? "فيديو التدريب" : "Training Video"}
                  </span>
                </div>
                <div className="relative aspect-video w-full overflow-hidden border border-white/15 bg-black">
                  <video
                    key={selectedCoach.id}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={selectedCoach.image}
                    className="h-full w-full object-cover"
                  >
                    <source src={selectedCoach.videoUrl} type="video/mp4" />
                  </video>
                </div>
              </div>

              {/* Bio & Credentials */}
              <p className="text-sm text-[#D4D4D8] leading-relaxed">
                {lang === "ar" ? selectedCoach.bioAr : selectedCoach.bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(lang === "ar"
                  ? selectedCoach.credentialsAr
                  : selectedCoach.credentials
                ).map((cred) => (
                  <div
                    key={cred}
                    className="p-3 border border-white/15 bg-[#121215] flex items-center gap-2.5"
                  >
                    <Award className="h-4 w-4 text-[#F97316] shrink-0" />
                    <span className="text-xs font-medium text-white/90">{cred}</span>
                  </div>
                ))}
              </div>

              {/* Personal Photo Gallery */}
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
                  <Images className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "صور الكابتن" : "Coach Photo Gallery"}</span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-[#121215]">
                  <Image
                    src={selectedCoach.gallery[activePhotoIndex] ?? selectedCoach.image}
                    alt={lang === "ar" ? selectedCoach.nameAr : selectedCoach.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 720px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="grid grid-cols-4 gap-2.5">
                  {selectedCoach.gallery.map((photo, idx) => (
                    <button
                      key={`${photo}-${idx}`}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`relative aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                        activePhotoIndex === idx
                          ? "border-[#F97316] ring-1 ring-[#F97316]"
                          : "border-white/15 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={photo}
                        alt=""
                        fill
                        sizes="160px"
                        className="object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
