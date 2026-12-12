import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, Users } from "lucide-react";
import { PROGRAMS } from "@/data/academy";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BookingDialog } from "@/components/booking-dialog";
import { Badge } from "@/components/ui/badge";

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

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#F5F1EA] overflow-x-clip">
      <Navbar />

      <main className="flex-1 pt-20 md:pt-24">
        {/* Program Hero Banner */}
        <section className="relative border-b border-[#F5F1EA]/15 bg-[#111111]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Link
                href="/#programs"
                className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A39E96] hover:text-[#C9A24B] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to All Programs
              </Link>

              <div className="flex flex-wrap items-center gap-2.5">
                <Badge className="rounded-none bg-[#C81E1E] text-white border-0 uppercase tracking-[0.18em] text-[10px] px-3 py-1.5 font-bold">
                  {program.eyebrow}
                </Badge>
                <Badge className="rounded-none bg-black border border-[#C9A24B]/50 text-[#C9A24B] uppercase tracking-[0.16em] text-[10px] px-3 py-1.5">
                  {program.ageOrFocus}
                </Badge>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[#F5F1EA] leading-[1.03]">
                {program.name}
              </h1>

              <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-[#D5BFA8]">
                {program.tagline}
              </p>

              <p className="text-sm sm:text-base text-[#A39E96] leading-relaxed max-w-2xl">
                {program.fullDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 border border-[#F5F1EA]/15 bg-[#0A0A0A] space-y-1">
                  <Users className="h-4 w-4 text-[#C9A24B]" />
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#A39E96]">
                    WHO IT&apos;S FOR
                  </p>
                  <p className="text-xs font-semibold text-[#F5F1EA]">
                    {program.ageOrFocus}
                  </p>
                </div>
                <div className="p-4 border border-[#F5F1EA]/15 bg-[#0A0A0A] space-y-1">
                  <Clock className="h-4 w-4 text-[#C9A24B]" />
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#A39E96]">
                    INTENSITY
                  </p>
                  <p className="text-xs font-semibold text-[#F5F1EA]">
                    {program.intensity}
                  </p>
                </div>
                <div className="p-4 border border-[#F5F1EA]/15 bg-[#0A0A0A] space-y-1">
                  <Calendar className="h-4 w-4 text-[#C9A24B]" />
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#A39E96]">
                    LEAD COACH
                  </p>
                  <p className="text-xs font-semibold text-[#F5F1EA]">
                    {program.leadCoach}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <BookingDialog
                  triggerLabel={`Book Free ${program.name} Trial`}
                  defaultProgram={program.name}
                  triggerClassName="bg-[#C81E1E] hover:bg-[#991B1B] text-white px-7 py-4"
                />
                <BookingDialog
                  triggerLabel="Book 1-on-1 Session"
                  mode="private"
                  triggerVariant="outline"
                  triggerClassName="border-[#F5F1EA]/35 text-[#F5F1EA] hover:bg-[#F5F1EA] hover:text-[#0A0A0A] px-6 py-4"
                />
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] w-full border border-[#F5F1EA]/20 overflow-hidden bg-[#0A0A0A]">
                <Image
                  src={program.image}
                  alt={program.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center red-dragon-img"
                />
                <div className="absolute inset-0 red-dragon-overlay" />
              </div>
            </div>
          </div>
        </section>

        {/* Class Structure & Benefits */}
        <section className="py-16 md:py-20 bg-[#0A0A0A] border-b border-[#F5F1EA]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Class Structure */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C9A24B]">
                  HOW EVERY SESSION RUNS
                </p>
                <h2 className="font-serif text-3xl font-extrabold uppercase tracking-tight">
                  Class Structure
                </h2>
              </div>

              <div className="space-y-4">
                {program.classStructure.map((block, idx) => (
                  <div
                    key={idx}
                    className="p-6 border border-[#F5F1EA]/15 bg-[#121212] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-serif text-lg font-bold uppercase text-[#F5F1EA]">
                        {block.phase}
                      </h3>
                      <span className="px-2.5 py-1 border border-[#C9A24B]/40 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A24B]">
                        {block.duration}
                      </span>
                    </div>
                    <p className="text-sm text-[#A39E96] leading-relaxed">
                      {block.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Benefits & Weekly Schedule */}
            <div className="lg:col-span-5 space-y-8">
              <div className="p-6 sm:p-8 border border-[#F5F1EA]/15 bg-[#121212] space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C81E1E]">
                  KEY OUTCOMES
                </p>
                <h2 className="font-serif text-2xl font-extrabold uppercase">
                  What You Gain
                </h2>
                <ul className="space-y-3">
                  {program.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[#D5BFA8]">
                      <CheckCircle2 className="h-4 w-4 text-[#C81E1E] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 sm:p-8 border border-[#C9A24B]/40 bg-[#121212] space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C9A24B]">
                  WEEKLY TIMETABLE
                </p>
                <h2 className="font-serif text-2xl font-extrabold uppercase">
                  Class Schedule
                </h2>
                <div className="divide-y divide-[#F5F1EA]/15 border-y border-[#F5F1EA]/15">
                  {program.schedule.map((slot, i) => (
                    <div key={i} className="py-3.5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F5F1EA]">
                          {slot.day}
                        </p>
                        <p className="text-[11px] text-[#A39E96]">{slot.level}</p>
                      </div>
                      <span className="text-xs font-semibold text-[#C9A24B] whitespace-nowrap">
                        {slot.time}
                      </span>
                    </div>
                  ))}
                </div>
                <BookingDialog
                  triggerLabel="Reserve Your Spot"
                  defaultProgram={program.name}
                  triggerClassName="w-full justify-center bg-[#C81E1E] hover:bg-[#991B1B] text-white"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Explore Other Disciplines */}
        <section className="py-14 bg-[#111111]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex items-center justify-between border-b border-[#F5F1EA]/15 pb-4">
              <h2 className="font-serif text-2xl font-extrabold uppercase">
                Other UFA Programs
              </h2>
              <Link
                href="/#programs"
                className="text-xs uppercase tracking-[0.16em] text-[#C9A24B] hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {otherPrograms.map((other) => (
                <Link
                  key={other.slug}
                  href={`/programs/${other.slug}`}
                  className="p-5 border border-[#F5F1EA]/15 bg-[#0A0A0A] hover:border-[#C81E1E] transition-colors flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9A24B]">
                      0{other.priority}
                    </span>
                    <h3 className="font-serif text-lg font-bold uppercase text-[#F5F1EA]">
                      {other.name}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#A39E96]">
                    Explore <ArrowRight className="h-3 w-3" />
                  </span>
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
