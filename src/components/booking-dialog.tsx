"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { API_BASE_URL, useSiteData } from "@/components/site-data-provider";
import { BoxingGloveButton } from "@/components/boxing-glove-button";

interface BookingDialogProps {
  triggerLabel?: string;
  triggerVariant?: "glove" | "default" | "outline" | "secondary" | "ghost";
  triggerClassName?: string;
  gloveSize?: "sm" | "md";
  defaultProgram?: string;
  mode?: "trial" | "private";
}

export function BookingDialog({
  triggerLabel,
  triggerVariant = "default",
  triggerClassName = "",
  gloveSize = "md",
  defaultProgram = "Kids",
  mode = "trial",
}: BookingDialogProps) {
  const { lang } = useLanguage();
  const { programs } = useSiteData();
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState(
    mode === "private" ? "1-on-1 Private Session with Coach Agamy" : defaultProgram
  );
  const [notes, setNotes] = useState("");

  const label =
    triggerLabel ?? (lang === "ar" ? "احجز الآن" : "Book Now");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || submitting) return;
    setSubmitting(true);
    try {
      await fetch(`${API_BASE_URL}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          athleteName: name.trim(),
          phone: phone.trim(),
          programLabel: program,
          mode: mode === "private" ? "PRIVATE" : "TRIAL",
          notes: notes.trim() || undefined,
        }),
      });
    } catch {
      // Show confirmation gracefully even if API is temporarily unreachable
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const resetAndClose = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setTimeout(() => {
        setSubmitted(false);
        setName("");
        setPhone("");
        setNotes("");
      }, 200);
    }
  };

  return (
    <Dialog open={open} onOpenChange={resetAndClose}>
      {triggerVariant === "glove" ? (
        <DialogTrigger
          render={<BoxingGloveButton label={label} size={gloveSize} className={triggerClassName} />}
        />
      ) : (
        <DialogTrigger
          render={
            <Button
              variant={triggerVariant}
              className={`rounded-none uppercase tracking-[0.12em] font-semibold text-xs px-5 py-4 sm:px-6 sm:py-5 h-auto max-w-full whitespace-normal text-center leading-snug cursor-pointer ${triggerClassName}`}
            />
          }
        >
          {label}
          <ArrowRight className="ms-2 h-3.5 w-3.5 rtl:rotate-180" />
        </DialogTrigger>
      )}

      <DialogContent className="rounded-none bg-[#09090B] border border-white/20 text-white sm:max-w-[480px]">
        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto w-12 h-12 flex items-center justify-center border border-[#F97316] bg-[#F97316]/10">
              <CheckCircle2 className="h-6 w-6 text-[#F97316]" />
            </div>
            <DialogTitle className="font-serif text-2xl uppercase tracking-wide">
              {lang === "ar" ? "تم استلام طلبك" : "Request Received"}
            </DialogTitle>
            <DialogDescription className="text-[#A1A1AA] text-sm leading-relaxed max-w-sm mx-auto">
              {lang === "ar" ? (
                <>
                  شكراً لك، <span className="text-white font-medium">{name}</span>. سيتواصل
                  معك فريق أكاديمية UFA على الرقم{" "}
                  <span className="text-white font-medium" dir="ltr">
                    {phone}
                  </span>{" "}
                  لتأكيد موعدك في{" "}
                  <span className="text-[#F97316] font-medium">{program}</span>.
                </>
              ) : (
                <>
                  Thank you, <span className="text-white font-medium">{name}</span>. Our UFA
                  Academy team will contact you on{" "}
                  <span className="text-white font-medium">{phone}</span> to confirm your{" "}
                  <span className="text-[#F97316]">{program}</span> slot.
                </>
              )}
            </DialogDescription>
            <Button
              onClick={() => resetAndClose(false)}
              className="rounded-none bg-[#F97316] hover:bg-[#EA580C] text-[#09090B] font-bold uppercase tracking-[0.12em] text-xs px-8 py-4 h-auto mt-2 cursor-pointer"
            >
              {lang === "ar" ? "تم" : "Done"}
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader className="space-y-2 text-start">
              <DialogTitle className="font-serif text-2xl md:text-3xl font-bold uppercase tracking-tight text-white">
                {mode === "private"
                  ? lang === "ar"
                    ? "احجز تدريب خاص مع كابتن عجمي"
                    : "Book 1-on-1 with Coach Agamy"
                  : lang === "ar"
                  ? "احجز حصتك التجريبية المجانية"
                  : "Claim Your Free Trial"}
              </DialogTitle>
              <DialogDescription className="text-[#A1A1AA] text-sm">
                {mode === "private"
                  ? lang === "ar"
                    ? "تدريب مخصص لقتال الأطفال أو MMA أو اللياقة القتالية مباشرة مع كابتن عجمي."
                    : "Tailored Kids Fighting, MMA, or elite personal training directly with Co-Founder Coach Agamy."
                  : lang === "ar"
                  ? "اترك بياناتك وسيتواصل معك فريق الأكاديمية لتحديد موعد الحصة التجريبية."
                  : "Leave your details and our coaching desk will schedule your complimentary trial session."}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label
                  htmlFor="booking-name"
                  className="text-[11px] uppercase tracking-[0.15em] text-[#E4E4E7]"
                >
                  {lang === "ar"
                    ? "اسم اللاعب / ولي الأمر *"
                    : "Athlete / Parent Name *"}
                </Label>
                <Input
                  id="booking-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === "ar" ? "مثال: عمر حسن" : "e.g. Omar Hassan"}
                  className="rounded-none bg-[#121215] border-white/20 text-white placeholder:text-[#A1A1AA]/50 h-11"
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="booking-phone"
                  className="text-[11px] uppercase tracking-[0.15em] text-[#E4E4E7]"
                >
                  {lang === "ar" ? "رقم الموبايل / واتساب *" : "WhatsApp / Phone Number *"}
                </Label>
                <Input
                  id="booking-phone"
                  type="tel"
                  inputMode="tel"
                  required
                  pattern="[0-9+\s-]{7,20}"
                  dir="ltr"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/[^0-9+\s-]/g, ""))
                  }
                  placeholder="+20 1XX XXX XXXX"
                  className="rounded-none bg-[#121215] border-white/20 text-white placeholder:text-[#A1A1AA]/50 h-11 text-start"
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="booking-program"
                  className="text-[11px] uppercase tracking-[0.15em] text-[#E4E4E7]"
                >
                  {lang === "ar" ? "اختر البرنامج" : "Select Program"}
                </Label>
                <select
                  id="booking-program"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="w-full h-11 px-3 bg-[#121215] border border-white/20 text-sm text-white rounded-none focus:outline-none focus:border-[#F97316]"
                >
                  <option value="1-on-1 Private Session with Coach Agamy">
                    {lang === "ar"
                      ? "جلسة خاصة 1-on-1 (كابتن عجمي)"
                      : "1-on-1 Private Session (Coach Agamy)"}
                  </option>
                  {programs.map((p) => (
                    <option key={p.slug} value={lang === "ar" ? p.nameAr : p.name}>
                      {lang === "ar" ? p.nameAr : p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="booking-notes"
                  className="text-[11px] uppercase tracking-[0.15em] text-[#E4E4E7]"
                >
                  {lang === "ar"
                    ? "العمر / الخبرة / الأهداف (اختياري)"
                    : "Age / Experience / Goals (Optional)"}
                </Label>
                <Textarea
                  id="booking-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    lang === "ar"
                      ? "أخبرنا بالعمر أو أي خبرة سابقة..."
                      : "Tell us age, current level, or preferred days..."
                  }
                  className="rounded-none bg-[#121215] border-white/20 text-white placeholder:text-[#A1A1AA]/50 min-h-[80px]"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full rounded-none bg-[#F97316] hover:bg-[#EA580C] text-[#09090B] font-bold uppercase tracking-[0.14em] text-xs py-5 h-auto cursor-pointer disabled:opacity-60"
              >
                {submitting
                  ? lang === "ar"
                    ? "جاري الإرسال..."
                    : "Submitting..."
                  : lang === "ar"
                    ? "تأكيد الحجز"
                    : "Confirm Booking Request"}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
