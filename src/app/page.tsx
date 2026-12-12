import React from "react";
import { Navbar } from "@/components/navbar";
import { HeroVideo } from "@/components/hero-video";
import { MarqueeStrip } from "@/components/marquee-strip";
import { ProgramsSection } from "@/components/programs-section";
import { CoachesSection } from "@/components/coaches-section";
import { JourneyAndFaq } from "@/components/journey-and-faq";
import { FounderSection } from "@/components/founder-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0A0202] text-[#F5F1EA] overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        {/* 1. Full-Bleed Intro Video (/videos/intro1.mp4 — 33vh mobile, 100vh desktop) */}
        <HeroVideo />

        {/* 2. Kinetic Marquee Strip */}
        <MarqueeStrip variant="crimson" />

        {/* 3. Train With Purpose — Balanced 6 Disciplines (Kids -> MMA -> Kickboxing -> Boxing -> Jiu-Jitsu -> Ladies) */}
        <ProgramsSection />

        {/* 4. Dark Marquee Divider */}
        <MarqueeStrip
          variant="dark"
          items={[
            "UNLEASH YOUR WARRIOR",
            "PRO & AMATEUR FIGHTERS",
            "REAL MARTIAL ARTS",
            "6 OF OCTOBER CITY CLUB - GATE 7",
            "1-ON-1 PRIVATE COACHING",
          ]}
        />

        {/* 5. Our Team — Unified Fytrhouse-style Horizontal Slider with Red Dragon Filter */}
        <CoachesSection />

        {/* 6. Your Pace. Your Standard. + Questions + Find UFA Academy */}
        <JourneyAndFaq />

        {/* 7. Co-Founder Section at the Bottom of the Website (Coach Agamy) */}
        <FounderSection />
      </main>

      <Footer />
    </div>
  );
}
