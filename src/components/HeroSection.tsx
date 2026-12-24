"use client";

import { useEffect, useState } from "react";
import { ArrowDown } from "@phosphor-icons/react";
import WaterSurfaceCanvas from "@/components/WaterSurfaceCanvas";
import { useRegattaMotion } from "@/components/MotionProvider";
import { REGATTA_CONFIG } from "@/data/regatta";

function computeRemaining(iso: string) {
  const diff = new Date(iso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function HeroSection() {
  const { scrollTo, playTick } = useRegattaMotion();
  const [countdown, setCountdown] = useState<ReturnType<typeof computeRemaining>>(null);

  useEffect(() => {
    const update = () => setCountdown(computeRemaining(REGATTA_CONFIG.mainShowcase.targetIso));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between bg-[#0A0A0A] text-[#F2EFE9] overflow-hidden pt-24 pb-8 px-4 sm:px-8 border-b border-[rgba(242,239,233,0.12)]"
    >
      {/* Background Photographic Layer + Placeholder Reel Slot */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/events/mashaal.jpg"
          alt="Nocturnal Mashaal torchlight on the Mula River"
          className="h-full w-full object-cover object-center opacity-35 scale-[1.03]"
        />
        {/* Deep obsidian-to-Mula vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/85 via-[#0D1B22]/55 to-[#0A0A0A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-transparent to-[#0A0A0A]/70" />
      </div>

      {/* Interactive WebGL River Ripple Layer */}
      <WaterSurfaceCanvas />

      {/* Colossal Translucent Watermark Numeral "99" */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-end pr-4 sm:pr-12 select-none overflow-hidden"
      >
        <span className="font-plate type-monument font-black text-stroke-chalk opacity-35 leading-none">
          99
        </span>
      </div>

      {/* Top Architectural Telemetry Bar */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(242,239,233,0.12)] pb-4 font-hud type-hud uppercase text-[#969C9E]">
        <div className="flex items-center gap-3">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D94E28]" />
          <span>COEP TECHNOLOGICAL UNIVERSITY · BOAT CLUB</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline text-[#969C9E]/75">
            [ASSET: mashaal-hero-loop.mp4 — from regatta.coepboatclub.com]
          </span>
          <span className="text-[#C8A15A]">EDITION 099 · EST. 1928</span>
        </div>
      </div>

      {/* Asymmetric Editorial Poster Lockup */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full my-auto py-12 sm:py-16 grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-8 space-y-6">
          <p className="font-hud type-hud uppercase text-[#C8A15A]">
            {REGATTA_CONFIG.season} · MULA RIVER, SHIVAJINAGAR, PUNE
          </p>

          <h1 className="text-[#F2EFE9]">
            <span className="font-clash type-h1 font-bold uppercase block tracking-[-0.04em]">
              99TH REGATTA
            </span>
            <span className="font-editorial italic text-[clamp(2.6rem,6.5vw,6.4rem)] leading-[0.92] text-[#C8A15A] block mt-2">
              Legacy in Motion
            </span>
          </h1>

          <p className="font-cabinet type-body text-[#F2EFE9]/80 max-w-[54ch]">
            Ninety-nine uninterrupted years on the Mula River. The penultimate chapter of India&apos;s
            longest-running collegiate aquatic festival — standing on the solemn threshold before
            the Centenary.
          </p>
        </div>

        {/* Right Telemetry Spec Plate (igloo / landonorris inspired) */}
        <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-5">
          <div className="w-full max-w-sm border border-[rgba(242,239,233,0.18)] bg-[#131618]/80 backdrop-blur-sm p-5">
            <div className="flex items-center justify-between border-b border-[rgba(242,239,233,0.12)] pb-3 mb-4 font-hud text-[10px] uppercase text-[#969C9E]">
              <span>NEXT SHOWCASE</span>
              <span className="text-[#C8A15A]">{REGATTA_CONFIG.mainShowcase.dayLabel}</span>
            </div>

            {countdown ? (
              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { label: "DAYS", val: String(countdown.days).padStart(2, "0") },
                  { label: "HRS", val: String(countdown.hours).padStart(2, "0") },
                  { label: "MIN", val: String(countdown.minutes).padStart(2, "0") },
                  { label: "SEC", val: String(countdown.seconds).padStart(2, "0") },
                ].map((unit, idx) => (
                  <div
                    key={unit.label}
                    className={`py-2 ${
                      idx < 3 ? "border-r border-[rgba(242,239,233,0.12)]" : ""
                    }`}
                  >
                    <div
                      className={`font-plate text-3xl sm:text-4xl font-bold ${
                        idx === 3 ? "text-[#D94E28]" : "text-[#F2EFE9]"
                      }`}
                    >
                      {unit.val}
                    </div>
                    <div className="font-hud text-[9px] text-[#969C9E] mt-1">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="font-hud text-xs uppercase text-[#C8A15A] py-2">
                99TH EDITION LIVE · SEASON 2026–27
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-[rgba(242,239,233,0.12)] flex items-center justify-between font-hud text-[10px] uppercase text-[#969C9E]">
              <span>INAUGURATED</span>
              <span className="text-[#F2EFE9]">{REGATTA_CONFIG.inauguration.dateDisplay}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom HUD Strip */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(242,239,233,0.12)] pt-4 font-hud type-hud uppercase text-[#969C9E]">
        <div className="flex items-center gap-6">
          <span>COORDS: {REGATTA_CONFIG.coordinates}</span>
          <span className="hidden sm:inline">SANGAM BASIN, PUNE</span>
        </div>

        <button
          type="button"
          onClick={() => {
            playTick(680);
            scrollTo("#legacy");
          }}
          data-cursor="SCROLL"
          className="group inline-flex items-center gap-3 text-[#F2EFE9] hover:text-[#C8A15A] transition-colors cursor-pointer"
        >
          <span>SCROLL TO ENTER</span>
          <span className="flex h-8 w-8 items-center justify-center border border-[rgba(242,239,233,0.28)] group-hover:border-[#C8A15A] transition-colors">
            <ArrowDown
              weight="light"
              className="h-3.5 w-3.5 group-hover:translate-y-0.5 transition-transform"
            />
          </span>
        </button>

        <div className="hidden md:flex items-center gap-2 text-[#969C9E]">
          <span>LIMCA BOOK OF RECORDS</span>
          <span className="text-[#C8A15A]">/ 99 EDITIONS</span>
        </div>
      </div>
    </section>
  );
}
