import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { HeroVideo } from "@/components/hero-video";
import { MarqueeStrip } from "@/components/marquee-strip";
import { ProgramsSection } from "@/components/programs-section";
import { FacilitiesSection } from "@/components/facilities-section";
import { CoachesSection } from "@/components/coaches-section";
import { JourneyAndFaq } from "@/components/journey-and-faq";
import { FounderSection } from "@/components/founder-section";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "UFA Academy | Ultimate Fight Academy Egypt — Unleash Your Warrior",
  description:
    "Train at Ultimate Fight Academy (UFA), 6 of October City Club - Gate 7. Kids Martial Arts, MMA, Kickboxing, Boxing, Jiu-Jitsu, Wrestling & Ladies classes.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-white overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        {/* 1. Full-Bleed Intro Video */}
        <HeroVideo />

        {/* 2. Kinetic Orange Marquee Strip */}
        <MarqueeStrip variant="orange" />

        {/* 3. Train With Purpose — 7 Disciplines */}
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
          itemsAr={[
            "أطلق العنان للمقاتل بداخلك",
            "مقاتلون محترفون وهواة",
            "فنون قتالية حقيقية",
            "نادي مدينة 6 أكتوبر - بوابة 7",
            "تدريب خاص فردي 1-ON-1",
          ]}
        />

        {/* 5. Academy Facilities Carousel (Cage, Boxing Ring, Sandbags, Mat Floor) */}
        <FacilitiesSection />

        {/* 6. Our Team — Horizontal Slider */}
        <CoachesSection />

        {/* 7. FAQ & Location */}
        <JourneyAndFaq />

        {/* 8. Co-Founder Section (Coach Agamy) */}
        <FounderSection />
      </main>

      <Footer />
    </div>
  );
}
