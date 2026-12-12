import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { TEAM_SLIDES } from "@/data/academy";
import { CoachDetailClient } from "@/components/coach-detail-client";

interface CoachPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TEAM_SLIDES.map((coach) => ({
    slug: coach.id,
  }));
}

export async function generateMetadata({ params }: CoachPageProps): Promise<Metadata> {
  const { slug } = await params;
  const coach = TEAM_SLIDES.find((c) => c.id === slug);
  if (!coach) {
    return { title: "Coach Not Found" };
  }

  const title = `${coach.name} (${coach.nameAr})`;
  const description = `${coach.discipline} — ${coach.bio}`;

  return {
    title,
    description,
    alternates: {
      canonical: `/coaches/${coach.id}`,
    },
    openGraph: {
      title: `${coach.name} | UFA Academy Egypt`,
      description,
      type: "profile",
      url: `/coaches/${coach.id}`,
      images: [
        {
          url: coach.image,
          alt: coach.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${coach.name} | UFA Academy Egypt`,
      description: coach.bio,
      images: [coach.image],
    },
  };
}

export default async function CoachDetailPage({ params }: CoachPageProps) {
  const { slug } = await params;
  const coach = TEAM_SLIDES.find((c) => c.id === slug);

  if (!coach) {
    notFound();
  }

  const otherCoaches = TEAM_SLIDES.filter((c) => c.id !== coach.id);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: coach.name,
    alternateName: coach.nameAr,
    jobTitle: coach.discipline,
    description: coach.bio,
    worksFor: {
      "@type": "Organization",
      name: "UFA Academy Egypt",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <CoachDetailClient coach={coach} otherCoaches={otherCoaches} />
    </>
  );
}
