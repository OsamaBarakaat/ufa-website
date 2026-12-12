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
import { PROGRAMS } from "@/data/academy";

interface BookingDialogProps {
  triggerLabel?: string;
  triggerVariant?: "default" | "outline" | "secondary" | "ghost";
  triggerClassName?: string;
  defaultProgram?: string;
  mode?: "trial" | "private";
}

export function BookingDialog({
  triggerLabel = "Book a Free Trial",
  triggerVariant = "default",
  triggerClassName = "",
  defaultProgram = "Kids Martial Arts",
  mode = "trial",
}: BookingDialogProps) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState(
    mode === "private" ? "1-on-1 Private Session with Coach Agamy" : defaultProgram
  );
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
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
      <DialogTrigger
        render={
          <Button
            variant={triggerVariant}
            className={`rounded-none uppercase tracking-[0.12em] font-semibold text-xs px-6 py-5 h-auto cursor-pointer ${triggerClassName}`}
          />
        }
      >
        {triggerLabel}
        <ArrowRight className="ml-2 h-3.5 w-3.5" />
      </DialogTrigger>
      <DialogContent className="rounded-none bg-[#111111] border border-[#F5F1EA]/20 text-[#F5F1EA] sm:max-w-[480px]">
        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto w-12 h-12 flex items-center justify-center border border-[#C9A24B] bg-[#C9A24B]/10">
              <CheckCircle2 className="h-6 w-6 text-[#C9A24B]" />
            </div>
            <DialogTitle className="font-serif text-2xl uppercase tracking-wide">
              Request Received
            </DialogTitle>
            <DialogDescription className="text-[#A39E96] text-sm leading-relaxed max-w-sm mx-auto">
              Thank you, <span className="text-[#F5F1EA] font-medium">{name}</span>. Our
              UFA Academy team will contact you on{" "}
              <span className="text-[#F5F1EA] font-medium">{phone}</span> to confirm your{" "}
              <span className="text-[#C9A24B]">{program}</span> slot.
            </DialogDescription>
            <Button
              onClick={() => resetAndClose(false)}
              className="rounded-none bg-[#C81E1E] hover:bg-[#991B1B] text-white uppercase tracking-[0.12em] text-xs px-8 py-4 h-auto mt-2"
            >
              Done
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader className="space-y-2 text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#DC2626]">
                {mode === "private" ? "1-ON-1 PRIVATE COACHING" : "UFA ACADEMY — GATE 7"}
              </p>
              <DialogTitle className="font-serif text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#F5F1EA]">
                {mode === "private"
                  ? "Book 1-on-1 with Coach Agamy"
                  : "Claim Your Free Trial"}
              </DialogTitle>
              <DialogDescription className="text-[#A39E96] text-sm">
                {mode === "private"
                  ? "Tailored Kids Fighting, MMA, or elite personal training directly with Co-Founder Coach Agamy."
                  : "Leave your details and our coaching desk will schedule your complimentary trial session."}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label
                  htmlFor="booking-name"
                  className="text-[11px] uppercase tracking-[0.15em] text-[#D5BFA8]"
                >
                  Athlete / Parent Name *
                </Label>
                <Input
                  id="booking-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Omar Hassan"
                  className="rounded-none bg-[#0A0A0A] border-[#F5F1EA]/20 text-[#F5F1EA] placeholder:text-[#A39E96]/50 h-11"
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="booking-phone"
                  className="text-[11px] uppercase tracking-[0.15em] text-[#D5BFA8]"
                >
                  WhatsApp / Phone Number *
                </Label>
                <Input
                  id="booking-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+20 1XX XXX XXXX"
                  className="rounded-none bg-[#0A0A0A] border-[#F5F1EA]/20 text-[#F5F1EA] placeholder:text-[#A39E96]/50 h-11"
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="booking-program"
                  className="text-[11px] uppercase tracking-[0.15em] text-[#D5BFA8]"
                >
                  Select Program
                </Label>
                <select
                  id="booking-program"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="w-full h-11 px-3 bg-[#0A0A0A] border border-[#F5F1EA]/20 text-sm text-[#F5F1EA] rounded-none focus:outline-none focus:border-[#C81E1E]"
                >
                  <option value="1-on-1 Private Session with Coach Agamy">
                    1-on-1 Private Session (Coach Agamy)
                  </option>
                  {PROGRAMS.map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.priority === 1 ? `${p.name} (#1 Priority)` : p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="booking-notes"
                  className="text-[11px] uppercase tracking-[0.15em] text-[#D5BFA8]"
                >
                  Age / Experience / Goals (Optional)
                </Label>
                <Textarea
                  id="booking-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us the athlete's age, preferred days, or training goals..."
                  className="rounded-none bg-[#0A0A0A] border-[#F5F1EA]/20 text-[#F5F1EA] placeholder:text-[#A39E96]/50 min-h-[84px]"
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-none bg-[#C81E1E] hover:bg-[#991B1B] text-white uppercase tracking-[0.15em] font-semibold text-xs h-12"
              >
                Confirm Request
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
