"use client";

import React from "react";
import { MapPin, Clock, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/ufa-logo";
import { BookingDialog } from "@/components/booking-dialog";
import { useLanguage } from "@/components/language-provider";
import { useSiteData } from "@/components/site-data-provider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function JourneyAndFaq() {
  const { lang } = useLanguage();
  const { faqs, academyInfo } = useSiteData();

  return (
    <>
      {/* QUESTIONS (Asymmetric 2-Column FAQ) */}
      <section
        id="faq"
        className="py-16 md:py-24 bg-[#121215] text-white border-b border-white/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F97316]">
              {lang === "ar" ? "إجابات سريعة" : "BEFORE YOU STEP ON THE MAT"}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
              {lang === "ar" ? "الأسئلة الشائعة" : "Questions"}
            </h2>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              {lang === "ar"
                ? "كل ما تحتاج معرفته قبل حجز حصتك التجريبية المجانية في أكاديمية UFA."
                : "Everything parents, beginners, and fighters ask before booking their first session."}
            </p>
            <BookingDialog
              triggerLabel={lang === "ar" ? "انضم الآن" : "Join Now"}
              triggerVariant="outline"
              triggerClassName="border-white/40 text-white hover:bg-[#F97316] hover:border-[#F97316] hover:text-[#09090B]"
            />
          </div>

          <div className="lg:col-span-8">
            <Accordion className="w-full border-t border-white/15">
              {faqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`faq-${idx}`}
                  className="border-b border-white/15"
                >
                  <AccordionTrigger className="py-5 text-start font-serif text-sm sm:text-base font-bold uppercase tracking-wide text-white hover:text-[#F97316] hover:no-underline">
                    {lang === "ar" ? faq.questionAr : faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#A1A1AA] leading-relaxed pb-5">
                    {lang === "ar" ? faq.answerAr : faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* FIND UFA ACADEMY */}
      <section
        id="location"
        className="py-16 md:py-20 bg-[#F4F4F5] text-[#09090B]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black/15 pb-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#EA580C]">
                {lang === "ar" ? "تفضل بزيارتنا" : "STEP INTO THE ACADEMY"}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#09090B] mt-1">
                {lang === "ar" ? "موقع الأكاديمية." : "Find UFA Academy."}
              </h2>
            </div>
            <BookingDialog
              triggerLabel={lang === "ar" ? "احجز زيارتك" : "Schedule Your Visit"}
              triggerClassName="bg-[#09090B] hover:bg-[#F97316] hover:text-[#09090B] text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 border border-black/15 bg-white space-y-2.5">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#F97316] shrink-0" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#52525B]">
                  {lang === "ar" ? "العنوان" : "LOCATION"}
                </p>
              </div>
              <a
                href={academyInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-base font-bold text-[#09090B] hover:text-[#EA580C] underline underline-offset-4 block w-fit"
              >
                {lang === "ar" ? academyInfo.locationAr : academyInfo.location}
              </a>
            </div>

            <div className="p-6 border border-black/15 bg-white space-y-2.5">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#F97316] shrink-0" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#52525B]">
                  {lang === "ar" ? "رقم الهاتف / واتساب" : "MOBILE"}
                </p>
              </div>
              <div className="space-y-1.5">
                {(academyInfo.mobiles?.length ? academyInfo.mobiles : [academyInfo.mobile]).map(
                  (phoneNum) => (
                    <a
                      key={phoneNum}
                      href={`tel:${phoneNum}`}
                      dir="ltr"
                      className="font-serif text-base font-bold text-[#09090B] hover:text-[#EA580C] underline underline-offset-4 block w-fit"
                    >
                      {phoneNum}
                    </a>
                  ),
                )}
              </div>
            </div>

            <div className="p-6 border border-black/15 bg-white space-y-2.5">
              <div className="flex items-center gap-2">
                <InstagramIcon className="h-4 w-4 text-[#F97316] shrink-0" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#52525B]">
                  {lang === "ar" ? "إنستجرام الرسمي" : "OFFICIAL INSTAGRAM"}
                </p>
              </div>
              <a
                href={academyInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-serif text-base font-bold text-[#09090B] hover:text-[#EA580C] underline underline-offset-4 block w-fit"
              >
                {academyInfo.instagramHandle}
              </a>
            </div>

            <div className="p-6 border border-black/15 bg-white space-y-2.5">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#F97316] shrink-0" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#52525B]">
                  {lang === "ar" ? "مواعيد العمل" : "OPENING HOURS"}
                </p>
              </div>
              <p className="text-sm font-semibold text-[#09090B]">
                {lang === "ar" ? academyInfo.hoursAr : academyInfo.hours}
              </p>
              {(academyInfo.holidaysAr || academyInfo.holidaysEn) && (
                <p className="text-xs text-[#52525B]">
                  {lang === "ar" ? academyInfo.holidaysAr : academyInfo.holidaysEn}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
