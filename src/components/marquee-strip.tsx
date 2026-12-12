import React from "react";

interface MarqueeStripProps {
  items?: string[];
  variant?: "crimson" | "dark";
}

const DEFAULT_ITEMS = [
  "UNLEASH YOUR WARRIOR",
  "KIDS MARTIAL ARTS",
  "MMA",
  "KICKBOXING",
  "BOXING",
  "JIU-JITSU",
  "LADIES ONLY",
  "6 OF OCTOBER CITY CLUB - GATE 7",
];

export function MarqueeStrip({
  items = DEFAULT_ITEMS,
  variant = "crimson",
}: MarqueeStripProps) {
  const bg =
    variant === "crimson"
      ? "bg-[#DC2626] text-white border-y border-white/15"
      : "bg-[#09090B] text-[#E4E4E7] border-y border-white/15";

  const content = (
    <div className="flex items-center gap-8 px-4">
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <span className="text-[11px] font-bold uppercase tracking-[0.26em] whitespace-nowrap">
            {item}
          </span>
          <span
            aria-hidden="true"
            className={`text-[10px] ${
              variant === "crimson" ? "text-[#0A0A0A]" : "text-[#C81E1E]"
            }`}
          >
            ◆
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className={`w-full overflow-hidden py-3 select-none ${bg}`}>
      <div className="animate-marquee">
        {content}
        {content}
      </div>
    </div>
  );
}
