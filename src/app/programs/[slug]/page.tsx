import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROGRAMS } from "@/data/academy";
import { ProgramDetailClient } from "@/components/program-detail-client";

interface ProgramPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROGRAMS.map((program) => ({
    slug: program.slug,
  }));
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) {
    return { title: "Program Not Found" };
  }

  const title = `${program.name} (${program.nameAr}) — ${program.ageOrFocus}`;
  const description = `${program.shortDescription} ${program.shortDescriptionAr} — UFA Academy, 6 of October City Club - Gate 7.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/programs/${program.slug}`,
    },
    openGraph: {
      title: `${program.name} | UFA Academy Egypt`,
      description: program.fullDescription,
      type: "article",
      url: `/programs/${program.slug}`,
      images: [
        {
          url: program.image,
          alt: `${program.name} at UFA Academy`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${program.name} | UFA Academy Egypt`,
      description: program.shortDescription,
      images: [program.image],
    },
  };
}

export default async function ProgramDetailPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    notFound();
  }

  const otherPrograms = PROGRAMS.filter((p) => p.slug !== program.slug);

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${program.name} Training — UFA Academy`,
    description: program.fullDescription,
    provider: {
      "@type": "Organization",
      name: "UFA Academy Egypt",
      sameAs: "https://ufa-website-liard.vercel.app",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <ProgramDetailClient program={program} otherPrograms={otherPrograms} />
    </>
  );
}
