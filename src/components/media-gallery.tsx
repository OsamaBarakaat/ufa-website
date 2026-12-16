"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { useAutoScroll } from "@/lib/use-auto-scroll";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

export interface GalleryPhoto {
  src: string;
  caption?: string;
  captionAr?: string;
}

interface MediaGalleryProps {
  photos: GalleryPhoto[];
  title?: string;
  titleAr?: string;
}

export function MediaGallery({ photos, title, titleAr }: MediaGalleryProps) {
  const { lang } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const { scrollManual } = useAutoScroll(
    containerRef,
    paused || lightboxIdx !== null || photos.length <= 3,
    44,
  );
  const loopedPhotos = photos.length > 3 ? [...photos, ...photos] : photos;

  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        {(title || titleAr) && (
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
            {lang === "ar" ? titleAr ?? title : title ?? titleAr}
          </h2>
        )}

        <div dir="ltr" className="flex items-center gap-2 shrink-0 ms-auto">
          <button
            type="button"
            onClick={() => scrollManual("left")}
            aria-label={lang === "ar" ? "تمرير لليسار" : "Scroll gallery left"}
            className="h-9 w-9 border border-white/25 bg-[#121215] text-white hover:bg-[#F97316] hover:border-[#F97316] hover:text-[#09090B] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollManual("right")}
            aria-label={lang === "ar" ? "تمرير لليمين" : "Scroll gallery right"}
            className="h-9 w-9 border border-white/25 bg-[#121215] text-white hover:bg-[#F97316] hover:border-[#F97316] hover:text-[#09090B] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Auto-scrolling horizontal photo strip */}
      <div
        ref={containerRef}
        dir="ltr"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex flex-row flex-nowrap w-max gap-4">
          {loopedPhotos.map((item, idx) => {
            const realIndex = idx % photos.length;
            return (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                onClick={() => setLightboxIdx(realIndex)}
                className="relative shrink-0 w-[72vw] sm:w-[44vw] md:w-[32vw] lg:w-[26vw] aspect-[4/3] overflow-hidden border border-white/15 bg-[#121215] group cursor-pointer"
              >
                <Image
                  src={item.src}
                  alt={
                    (lang === "ar" ? item.captionAr : item.caption) ||
                    "UFA Academy Photo"
                  }
                  fill
                  sizes="(max-width: 640px) 72vw, (max-width: 1024px) 44vw, 26vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-12 w-12 bg-black/80 border border-[#F97316] text-[#F97316] flex items-center justify-center">
                    <Maximize2 className="h-5 w-5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Zoomed Image */}
      <Dialog
        open={lightboxIdx !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxIdx(null);
        }}
      >
        <DialogContent className="rounded-none bg-[#09090B]/95 border border-white/20 text-white sm:max-w-4xl p-3 sm:p-5">
          <DialogTitle className="sr-only">
            {lang === "ar" ? "عرض الصورة" : "Photo Preview"}
          </DialogTitle>
          {activePhoto && lightboxIdx !== null && (
            <div className="space-y-3">
              <div className="relative aspect-[16/10] w-full bg-black overflow-hidden border border-white/15">
                <Image
                  src={activePhoto.src}
                  alt={
                    (lang === "ar" ? activePhoto.captionAr : activePhoto.caption) ||
                    "UFA Academy Photo"
                  }
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#D4D4D8]">
                  {lang === "ar" ? activePhoto.captionAr : activePhoto.caption}
                </p>
                {photos.length > 1 && (
                  <div dir="ltr" className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length)
                      }
                      aria-label="Previous photo"
                      className="h-9 w-9 border border-white/25 bg-[#121215] text-white hover:bg-[#F97316] hover:text-[#09090B] flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % photos.length)}
                      aria-label="Next photo"
                      className="h-9 w-9 border border-white/25 bg-[#121215] text-white hover:bg-[#F97316] hover:text-[#09090B] flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
