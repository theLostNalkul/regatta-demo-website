"use client";

import { useRegattaMotion } from "@/components/MotionProvider";

const TOKENS = [
  { text: "99 Years of Still Water", style: "serif" },
  { text: "SHELL GAMES", style: "clash" },
  { text: "Torchlight & Rhythm", style: "serif" },
  { text: "MULA RIVER", style: "clash" },
  { text: "Est. 1928", style: "serif" },
  { text: "MASHAAL DANCE", style: "clash" },
  { text: "Toward the Centenary", style: "serif" },
  { text: "KAYAK BALLET", style: "clash" },
];

export default function MarqueeRibbon() {
  const { velocity, reducedMotion } = useRegattaMotion();
  const clampedSkew = reducedMotion
    ? 0
    : Math.max(-2, Math.min(2, velocity * 0.08));

  const repeated = [...TOKENS, ...TOKENS];

  return (
    <div
      aria-label="Regatta Heritage Ticker"
      className="relative overflow-hidden bg-[#0A0A0A] border-y border-[rgba(242,239,233,0.12)] py-5 sm:py-6 select-none"
    >
      <div
        className="animate-marquee-track items-center gap-8 sm:gap-12 transition-transform duration-150 ease-out"
        style={{ transform: `skewX(${clampedSkew}deg)` }}
      >
        {repeated.map((token, idx) => (
          <div key={idx} className="flex items-center gap-8 sm:gap-12 shrink-0">
            {token.style === "serif" ? (
              <span className="font-editorial italic text-2xl sm:text-4xl text-[#C8A15A]">
                {token.text}
              </span>
            ) : (
              <span className="font-clash text-xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#F2EFE9]">
                {token.text}
              </span>
            )}
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#D94E28]" />
          </div>
        ))}
      </div>
    </div>
  );
}
