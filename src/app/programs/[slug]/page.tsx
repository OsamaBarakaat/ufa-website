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
    return { title: "Program Not Found | UFA Academy" };
  }
  return {
    title: `${program.name} | UFA Academy Egypt`,
    description: program.shortDescription,
  };
}

export default async function ProgramDetailPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    notFound();
  }

  const otherPrograms = PROGRAMS.filter((p) => p.slug !== program.slug);

  return <ProgramDetailClient program={program} otherPrograms={otherPrograms} />;
}
