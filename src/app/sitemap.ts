import type { MetadataRoute } from "next";
import { PROGRAMS, TEAM_SLIDES } from "@/data/academy";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ufa-website-liard.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const programEntries: MetadataRoute.Sitemap = PROGRAMS.map((program) => ({
    url: `${SITE_URL}/programs/${program.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const coachEntries: MetadataRoute.Sitemap = TEAM_SLIDES.map((coach) => ({
    url: `${SITE_URL}/coaches/${coach.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...programEntries,
    ...coachEntries,
  ];
}
