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
    return { title: "Coach Not Found | UFA Academy" };
  }
  return {
    title: `${coach.name} | UFA Academy Egypt`,
    description: coach.bio,
  };
}

export default async function CoachDetailPage({ params }: CoachPageProps) {
  const { slug } = await params;
  const coach = TEAM_SLIDES.find((c) => c.id === slug);

  if (!coach) {
    notFound();
  }

  const otherCoaches = TEAM_SLIDES.filter((c) => c.id !== coach.id);

  return <CoachDetailClient coach={coach} otherCoaches={otherCoaches} />;
}
