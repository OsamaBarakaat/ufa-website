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
    return `${API_ORIGIN}/api${trimmed}`;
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

export interface MarqueeSlotConfig {
  enabled: boolean;
  itemsEn: string[];
  itemsAr: string[];
}

export interface MarqueeConfig {
  top: MarqueeSlotConfig;
  bottom: MarqueeSlotConfig;
}

export interface LegalPagesConfig {
  privacyAr: string;
  privacyEn: string;
  termsAr: string;
  termsEn: string;
}

export type AcademyInfoType = typeof ACADEMY_INFO & {
  mobiles: string[];
  email?: string;
  googleMapsUrl: string;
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

const DEFAULT_GOOGLE_MAPS_URL = "https://maps.app.goo.gl/1oeTfcbZSSqe42sL9";

const DEFAULT_HERO_MEDIA: HeroMediaConfig = {
  heroVideoUrl: "/videos/intro1.mp4",
  heroPosterUrl: "/images/ufa.jpg",
  agamyPhotoUrl: FOUNDER_AGAMY.image,
  agamyVideoUrl: FOUNDER_AGAMY.videoUrl,
};

const DEFAULT_MARQUEE_CONFIG: MarqueeConfig = {
  top: {
    enabled: true,
    itemsEn: [
      "UNLEASH YOUR WARRIOR",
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
      "أطلق العنان للمقاتل بداخلك",
      "فنون قتالية للأطفال",
      "فنون القتال المختلطة (MMA)",
      "كيك بوكسينج",
      "ملاكمة",
      "جوجيتسو برازيلية",
      "مصارعة",
      "حصص للسيدات فقط",
      "نادي مدينة 6 أكتوبر — بوابة 7",
    ],
  },
  bottom: {
    enabled: true,
    itemsEn: [
      "UNLEASH YOUR WARRIOR",
      "PRO & AMATEUR FIGHTERS",
      "REAL MARTIAL ARTS",
      "6 OF OCTOBER CITY CLUB - GATE 7",
      "1-ON-1 PRIVATE COACHING",
    ],
    itemsAr: [
      "أطلق العنان للمقاتل بداخلك",
      "مقاتلون محترفون وهواة",
      "فنون قتالية حقيقية",
      "نادي مدينة 6 أكتوبر - بوابة 7",
      "تدريب خاص فردي 1-ON-1",
    ],
  },
};

const DEFAULT_LEGAL_PAGES: LegalPagesConfig = {
  privacyAr:
    "تحترم أكاديمية UFA خصوصية جميع المتدربين وأولياء الأمور ولا تشارك البيانات الشخصية مع أي طرف ثالث.",
  privacyEn:
    "UFA Academy respects the privacy of all athletes and parents and never shares personal data with third parties.",
  termsAr:
    "تخضع جميع الاشتراكات والحصص التدريبية للوائح السلامة والانضباط داخل أكاديمية UFA.",
  termsEn:
    "All memberships and training sessions are subject to UFA Academy safety and code-of-conduct policies.",
};

const DEFAULT_SITE_DATA: SiteDataContextValue = {
  academyInfo: {
    ...ACADEMY_INFO,
    mobiles: [ACADEMY_INFO.mobile],
    googleMapsUrl: DEFAULT_GOOGLE_MAPS_URL,
  },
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

function parseMarqueeSlot(
  raw: unknown,
  fallback: MarqueeSlotConfig,
): MarqueeSlotConfig {
  if (!raw || typeof raw !== "object") return fallback;
  const obj = raw as Record<string, unknown>;
  const itemsEn = asStringArray(obj.itemsEn);
  const itemsAr = asStringArray(obj.itemsAr);
  return {
    enabled: typeof obj.enabled === "boolean" ? obj.enabled : fallback.enabled,
    itemsEn: itemsEn.length > 0 ? itemsEn : fallback.itemsEn,
    itemsAr: itemsAr.length > 0 ? itemsAr : fallback.itemsAr,
  };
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
        const parsedMobiles = asStringArray(rawInfo.mobiles).slice(0, 5);
        const primaryMobile =
          parsedMobiles[0] || (rawInfo.mobile as string) || ACADEMY_INFO.mobile;
        const nextMobiles =
          parsedMobiles.length > 0 ? parsedMobiles : [primaryMobile];
        const nextInfo: AcademyInfoType = {
          ...ACADEMY_INFO,
          mobile: primaryMobile,
          mobiles: nextMobiles,
          email: (rawInfo.email as string) || undefined,
          location: (rawInfo.location as string) || ACADEMY_INFO.location,
          locationAr: (rawInfo.locationAr as string) || ACADEMY_INFO.locationAr,
          googleMapsUrl: (rawInfo.googleMapsUrl as string) || DEFAULT_GOOGLE_MAPS_URL,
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

        // 3. Facilities (supports both CMS fields titleEn/descriptionEn/specsEn & legacy title/subtitle)
        const rawFac = settingsMap.get("facilities_media") || {};
        let nextFacilities: AcademyFacility[] = ACADEMY_FACILITIES;
        if (Array.isArray(rawFac.items)) {
          nextFacilities = rawFac.items.map((item: Record<string, unknown>, idx: number) => {
            const fallback = ACADEMY_FACILITIES[idx % ACADEMY_FACILITIES.length];
            const specsEn = (item.specsEn as string) || (item.subtitle as string) || fallback.specs;
            const specsAr = (item.specsAr as string) || (item.subtitleAr as string) || fallback.specsAr;
            return {
              id: (item.id as string) || `facility-${idx}`,
              title: (item.titleEn as string) || (item.title as string) || fallback.title,
              titleAr: (item.titleAr as string) || fallback.titleAr,
              subtitle: specsEn,
              subtitleAr: specsAr,
              description: (item.descriptionEn as string) || (item.description as string) || fallback.description,
              descriptionAr: (item.descriptionAr as string) || fallback.descriptionAr,
              specs: specsEn,
              specsAr: specsAr,
              image: resolveMediaUrl(item.image as string, fallback.image),
            };
          });
        }

        // 4. Dual Marquee Config (Top Orange + Bottom Dark)
        const rawMarquee = settingsMap.get("marquee_config") || {};
        const hasDual = Boolean(rawMarquee.top || rawMarquee.bottom);
        const nextMarquee: MarqueeConfig = hasDual
          ? {
              top: parseMarqueeSlot(rawMarquee.top, DEFAULT_MARQUEE_CONFIG.top),
              bottom: parseMarqueeSlot(rawMarquee.bottom, DEFAULT_MARQUEE_CONFIG.bottom),
            }
          : {
              top: parseMarqueeSlot(rawMarquee, DEFAULT_MARQUEE_CONFIG.top),
              bottom: parseMarqueeSlot(rawMarquee, DEFAULT_MARQUEE_CONFIG.bottom),
            };

        // 5. Legal Pages
        const rawLegal = settingsMap.get("legal_pages") || {};
        const nextLegal: LegalPagesConfig = {
          privacyAr: (rawLegal.privacyAr as string) || DEFAULT_LEGAL_PAGES.privacyAr,
          privacyEn: (rawLegal.privacyEn as string) || DEFAULT_LEGAL_PAGES.privacyEn,
          termsAr: (rawLegal.termsAr as string) || DEFAULT_LEGAL_PAGES.termsAr,
          termsEn: (rawLegal.termsEn as string) || DEFAULT_LEGAL_PAGES.termsEn,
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
            (c) => Boolean(c.isFounder) || c.slug === "agamy",
          );
          if (founderRow) {
            nextFounder = {
              ...FOUNDER_AGAMY,
              name: (founderRow.nameEn as string) || FOUNDER_AGAMY.name,
              nameAr: (founderRow.nameAr as string) || FOUNDER_AGAMY.nameAr,
              role: (founderRow.websiteTitleEn as string) || FOUNDER_AGAMY.role,
              roleAr: (founderRow.websiteTitleAr as string) || FOUNDER_AGAMY.roleAr,
              bio: (founderRow.bioEn as string) || (founderRow.websiteBioEn as string) || FOUNDER_AGAMY.bio,
              bioAr: (founderRow.bioAr as string) || (founderRow.websiteBioAr as string) || FOUNDER_AGAMY.bioAr,
              image:
                nextHero.agamyPhotoUrl ||
                resolveMediaUrl(founderRow.imageUrl as string) ||
                FOUNDER_AGAMY.image,
              videoUrl:
                nextHero.agamyVideoUrl ||
                resolveMediaUrl(founderRow.videoUrl as string) ||
                FOUNDER_AGAMY.videoUrl,
            };
          }

          const teamRows = remoteCoaches.filter(
            (c) => !c.isFounder && c.slug !== "agamy",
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
                bio: (c.bioEn as string) || (c.websiteBioEn as string) || fallback.bio,
                bioAr: (c.bioAr as string) || (c.websiteBioAr as string) || fallback.bioAr,
                image: resolveMediaUrl(c.imageUrl as string, fallback.image),
                videoUrl: resolveMediaUrl(c.videoUrl as string, fallback.videoUrl),
                gallery: galleryRaw.length > 0 ? galleryRaw : fallback.gallery,
              };
            });
          }
        }

        // 8. FAQs
        let nextFaqs: FaqItem[] = FAQS;
        if (Array.isArray(json.faqs)) {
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
