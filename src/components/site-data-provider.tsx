"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  ACADEMY_FACILITIES,
  ACADEMY_INFO,
  FAQS,
  FOUNDER_AGAMY,
  PROGRAMS,
  TEAM_SLIDES,
  type AcademyFacility,
  type Program,
  type TeamSlide,
} from "@/data/academy";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://ufa-backend.vercel.app/api";

export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

export function resolveMediaUrl(url: string | null | undefined, fallback = ""): string {
  if (!url || !url.trim()) return fallback;
  const trimmed = url.trim();
  if (trimmed.startsWith("/uploads/")) {
    return `${API_ORIGIN}${trimmed}`;
  }
  return trimmed;
}

export interface FaqItem {
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
}

export interface HeroMediaConfig {
  heroVideoUrl: string;
  heroPosterUrl: string;
  agamyPhotoUrl: string;
  agamyVideoUrl: string;
}

export interface MarqueeConfig {
  enabled: boolean;
  itemsEn: string[];
  itemsAr: string[];
}

export interface LegalPagesConfig {
  privacyAr: string;
  privacyEn: string;
  termsAr: string;
  termsEn: string;
}

export type AcademyInfoType = typeof ACADEMY_INFO & {
  email?: string;
  holidaysEn?: string;
  holidaysAr?: string;
  facebookUrl?: string;
  tiktokUrl?: string;
  youtubeUrl?: string;
};

export interface SiteDataContextValue {
  academyInfo: AcademyInfoType;
  programs: Program[];
  facilities: AcademyFacility[];
  coaches: TeamSlide[];
  founder: typeof FOUNDER_AGAMY;
  faqs: FaqItem[];
  heroMedia: HeroMediaConfig;
  marqueeConfig: MarqueeConfig;
  legalPages: LegalPagesConfig;
  loaded: boolean;
}

const DEFAULT_HERO_MEDIA: HeroMediaConfig = {
  heroVideoUrl: "/videos/intro1.mp4",
  heroPosterUrl: "/images/hero-poster.jpg",
  agamyPhotoUrl: FOUNDER_AGAMY.image,
  agamyVideoUrl: FOUNDER_AGAMY.videoUrl,
};

const DEFAULT_MARQUEE_CONFIG: MarqueeConfig = {
  enabled: true,
  itemsEn: [
    "KIDS MARTIAL ARTS",
    "MIXED MARTIAL ARTS (MMA)",
    "KICKBOXING",
    "BOXING",
    "BRAZILIAN JIU-JITSU",
    "WRESTLING",
    "LADIES ONLY",
    "6 OF OCTOBER CITY CLUB — GATE 7",
  ],
  itemsAr: [
    "فنون قتالية للأطفال",
    "فنون قتالية مختلطة (MMA)",
    "كيك بوكسينج",
    "ملاكمة",
    "جوجيتسو برازيلية",
    "مصارعة",
    "حصص للسيدات فقط",
    "نادي مدينة 6 أكتوبر — بوابة 7",
  ],
};

const DEFAULT_LEGAL_PAGES: LegalPagesConfig = {
  privacyAr: "",
  privacyEn: "",
  termsAr: "",
  termsEn: "",
};

const DEFAULT_SITE_DATA: SiteDataContextValue = {
  academyInfo: ACADEMY_INFO,
  programs: PROGRAMS,
  facilities: ACADEMY_FACILITIES,
  coaches: TEAM_SLIDES,
  founder: FOUNDER_AGAMY,
  faqs: FAQS,
  heroMedia: DEFAULT_HERO_MEDIA,
  marqueeConfig: DEFAULT_MARQUEE_CONFIG,
  legalPages: DEFAULT_LEGAL_PAGES,
  loaded: false,
};

const SiteDataContext = createContext<SiteDataContextValue>(DEFAULT_SITE_DATA);

function asStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val.filter((v): v is string => typeof v === "string" && v.trim().length > 0);
}

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteDataContextValue>(DEFAULT_SITE_DATA);

  useEffect(() => {
    let cancelled = false;

    async function loadSiteData() {
      try {
        const res = await fetch(`${API_BASE_URL}/cms/site-data`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const json = await res.json();
        if (cancelled || !json) return;

        const settingsMap = new Map<string, Record<string, unknown>>();
        if (Array.isArray(json.settings)) {
          for (const s of json.settings) {
            if (s?.key && s?.valueJson && typeof s.valueJson === "object") {
              settingsMap.set(s.key, s.valueJson as Record<string, unknown>);
            }
          }
        }

        // 1. Academy Info
        const rawInfo = settingsMap.get("academy_info") || {};
        const nextInfo: AcademyInfoType = {
          ...ACADEMY_INFO,
          mobile: (rawInfo.mobile as string) || ACADEMY_INFO.mobile,
          email: (rawInfo.email as string) || undefined,
          location: (rawInfo.location as string) || ACADEMY_INFO.location,
          locationAr: (rawInfo.locationAr as string) || ACADEMY_INFO.locationAr,
          hours: (rawInfo.hours as string) || ACADEMY_INFO.hours,
          hoursAr: (rawInfo.hoursAr as string) || ACADEMY_INFO.hoursAr,
          holidaysEn: (rawInfo.holidaysEn as string) || undefined,
          holidaysAr: (rawInfo.holidaysAr as string) || undefined,
          instagramUrl: (rawInfo.instagramUrl as string) || ACADEMY_INFO.instagramUrl,
          facebookUrl: (rawInfo.facebookUrl as string) || undefined,
          tiktokUrl: (rawInfo.tiktokUrl as string) || undefined,
          youtubeUrl: (rawInfo.youtubeUrl as string) || undefined,
        };

        // 2. Hero Media
        const rawHero = settingsMap.get("hero_media") || {};
        const nextHero: HeroMediaConfig = {
          heroVideoUrl: resolveMediaUrl(rawHero.heroVideoUrl as string, DEFAULT_HERO_MEDIA.heroVideoUrl),
          heroPosterUrl: resolveMediaUrl(rawHero.heroPosterUrl as string, DEFAULT_HERO_MEDIA.heroPosterUrl),
          agamyPhotoUrl: resolveMediaUrl(rawHero.agamyPhotoUrl as string, DEFAULT_HERO_MEDIA.agamyPhotoUrl),
          agamyVideoUrl: resolveMediaUrl(rawHero.agamyVideoUrl as string, DEFAULT_HERO_MEDIA.agamyVideoUrl),
        };

        // 3. Facilities
        const rawFac = settingsMap.get("facilities_media") || {};
        let nextFacilities: AcademyFacility[] = ACADEMY_FACILITIES;
        if (Array.isArray(rawFac.items) && rawFac.items.length > 0) {
          nextFacilities = rawFac.items.map((item: Record<string, unknown>, idx: number) => {
            const fallback = ACADEMY_FACILITIES[idx % ACADEMY_FACILITIES.length];
            return {
              ...fallback,
              id: (item.id as string) || fallback.id,
              title: (item.title as string) || fallback.title,
              titleAr: (item.titleAr as string) || fallback.titleAr,
              subtitle: (item.subtitle as string) || fallback.subtitle,
              subtitleAr: (item.subtitleAr as string) || fallback.subtitleAr,
              image: resolveMediaUrl(item.image as string, fallback.image),
            };
          });
        }

        // 4. Marquee Config
        const rawMarquee = settingsMap.get("marquee_config") || {};
        const itemsEn = asStringArray(rawMarquee.itemsEn);
        const itemsAr = asStringArray(rawMarquee.itemsAr);
        const nextMarquee: MarqueeConfig = {
          enabled: typeof rawMarquee.enabled === "boolean" ? rawMarquee.enabled : true,
          itemsEn: itemsEn.length > 0 ? itemsEn : DEFAULT_MARQUEE_CONFIG.itemsEn,
          itemsAr: itemsAr.length > 0 ? itemsAr : DEFAULT_MARQUEE_CONFIG.itemsAr,
        };

        // 5. Legal Pages
        const rawLegal = settingsMap.get("legal_pages") || {};
        const nextLegal: LegalPagesConfig = {
          privacyAr: (rawLegal.privacyAr as string) || "",
          privacyEn: (rawLegal.privacyEn as string) || "",
          termsAr: (rawLegal.termsAr as string) || "",
          termsEn: (rawLegal.termsEn as string) || "",
        };

        // 6. Programs
        let nextPrograms = PROGRAMS;
        if (Array.isArray(json.programs) && json.programs.length > 0) {
          const staticBySlug = new Map(PROGRAMS.map((p) => [p.slug, p]));
          nextPrograms = json.programs.map((p: Record<string, unknown>, idx: number) => {
            const slug = String(p.slug || "");
            const fallback = staticBySlug.get(slug) || PROGRAMS[idx % PROGRAMS.length];
            const galleryRaw = asStringArray(p.galleryJson).map((u) => resolveMediaUrl(u));
            const nameEn = (p.nameEn as string) || fallback.name;
            const nameAr = (p.nameAr as string) || fallback.nameAr;
            return {
              ...fallback,
              slug: slug || fallback.slug,
              name: nameEn,
              nameAr,
              eyebrow: (p.eyebrowEn as string) || fallback.eyebrow,
              eyebrowAr: (p.eyebrowAr as string) || fallback.eyebrowAr,
              tagline: (p.taglineEn as string) || fallback.tagline,
              taglineAr: (p.taglineAr as string) || fallback.taglineAr,
              shortDescription: (p.shortDescriptionEn as string) || fallback.shortDescription,
              shortDescriptionAr: (p.shortDescriptionAr as string) || fallback.shortDescriptionAr,
              fullDescription: (p.fullDescriptionEn as string) || fallback.fullDescription,
              fullDescriptionAr: (p.fullDescriptionAr as string) || fallback.fullDescriptionAr,
              image: resolveMediaUrl(p.imageUrl as string, fallback.image),
              videoUrl: resolveMediaUrl(p.videoUrl as string, fallback.videoUrl),
              gallery:
                galleryRaw.length > 0
                  ? galleryRaw.map((src) => ({
                      src,
                      caption: nameEn,
                      captionAr: nameAr,
                    }))
                  : fallback.gallery,
            };
          });
        }

        // 7. Coaches & Founder
        let nextCoaches = TEAM_SLIDES;
        let nextFounder = {
          ...FOUNDER_AGAMY,
          image: nextHero.agamyPhotoUrl,
          videoUrl: nextHero.agamyVideoUrl,
        };
        if (Array.isArray(json.coaches) && json.coaches.length > 0) {
          const staticCoachById = new Map(TEAM_SLIDES.map((c) => [c.id, c]));
          const remoteCoaches = json.coaches as Array<Record<string, unknown>>;

          const founderRow = remoteCoaches.find(
            (c) => Boolean(c.isFounder) || c.slug === "agamy"
          );
          if (founderRow) {
            nextFounder = {
              ...FOUNDER_AGAMY,
              name: (founderRow.nameEn as string) || FOUNDER_AGAMY.name,
              nameAr: (founderRow.nameAr as string) || FOUNDER_AGAMY.nameAr,
              role: (founderRow.websiteTitleEn as string) || FOUNDER_AGAMY.role,
              roleAr: (founderRow.websiteTitleAr as string) || FOUNDER_AGAMY.roleAr,
              bio: (founderRow.websiteBioEn as string) || FOUNDER_AGAMY.bio,
              bioAr: (founderRow.websiteBioAr as string) || FOUNDER_AGAMY.bioAr,
              image:
                resolveMediaUrl(founderRow.imageUrl as string) ||
                nextHero.agamyPhotoUrl ||
                FOUNDER_AGAMY.image,
              videoUrl:
                resolveMediaUrl(founderRow.videoUrl as string) ||
                nextHero.agamyVideoUrl ||
                FOUNDER_AGAMY.videoUrl,
            };
          }

          const teamRows = remoteCoaches.filter(
            (c) => !c.isFounder && c.slug !== "agamy"
          );
          if (teamRows.length > 0) {
            nextCoaches = teamRows.map((c, idx) => {
              const slug = String(c.slug || "");
              const fallback = staticCoachById.get(slug) || TEAM_SLIDES[idx % TEAM_SLIDES.length];
              const galleryRaw = asStringArray(c.galleryJson).map((u) => resolveMediaUrl(u));
              return {
                ...fallback,
                id: slug || fallback.id,
                name: (c.nameEn as string) || fallback.name,
                nameAr: (c.nameAr as string) || fallback.nameAr,
                discipline: (c.websiteTitleEn as string) || fallback.discipline,
                disciplineAr: (c.websiteTitleAr as string) || fallback.disciplineAr,
                bio: (c.websiteBioEn as string) || fallback.bio,
                bioAr: (c.websiteBioAr as string) || fallback.bioAr,
                image: resolveMediaUrl(c.imageUrl as string, fallback.image),
                videoUrl: resolveMediaUrl(c.videoUrl as string, fallback.videoUrl),
                gallery: galleryRaw.length > 0 ? galleryRaw : fallback.gallery,
              };
            });
          }
        }

        // 8. FAQs
        let nextFaqs: FaqItem[] = FAQS;
        if (Array.isArray(json.faqs) && json.faqs.length > 0) {
          nextFaqs = json.faqs.map((f: Record<string, unknown>) => ({
            question: String(f.questionEn || ""),
            questionAr: String(f.questionAr || ""),
            answer: String(f.answerEn || ""),
            answerAr: String(f.answerAr || ""),
          }));
        }

        setData({
          academyInfo: nextInfo,
          programs: nextPrograms,
          facilities: nextFacilities,
          coaches: nextCoaches,
          founder: nextFounder,
          faqs: nextFaqs,
          heroMedia: nextHero,
          marqueeConfig: nextMarquee,
          legalPages: nextLegal,
          loaded: true,
        });
      } catch {
        // Keep static defaults silently on network error
      }
    }

    loadSiteData();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <SiteDataContext.Provider value={data}>{children}</SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
