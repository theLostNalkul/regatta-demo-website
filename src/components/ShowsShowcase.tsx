"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "@phosphor-icons/react";
import { useRegattaMotion } from "@/components/MotionProvider";
import { REGATTA_SHOWS, RegattaShow } from "@/data/regatta";

export default function ShowsShowcase() {
  const { playTick, setScrollLocked } = useRegattaMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [inspected, setInspected] = useState<RegattaShow | null>(null);

  useEffect(() => {
    setScrollLocked(Boolean(inspected));
    return () => setScrollLocked(false);
  }, [inspected, setScrollLocked]);

  useEffect(() => {
    if (!inspected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspected]);

  const active = REGATTA_SHOWS[activeIdx];
  const isMashaal = active.id === "mashaal-dance";

  return (
    <section
      id="shows"
      className={`relative py-24 sm:py-32 px-4 sm:px-8 border-b border-[rgba(242,239,233,0.12)] transition-colors duration-700 overflow-hidden ${
        isMashaal ? "bg-[#0D1B22]" : "bg-[#0A0A0A]"
      }`}
    >
      {/* Mashaal Finale Ambient Ember Vignette (<=5% viewport usage) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-32 right-0 h-[420px] w-[420px] rounded-full blur-[150px] transition-opacity duration-700 ${
          isMashaal ? "bg-[#D94E28]/20 opacity-100" : "opacity-0"
        }`}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[rgba(242,239,233,0.12)] pb-10 mb-12">
          <div>
            <p className="font-hud type-hud uppercase text-[#C8A15A]">
              CHAPTER 04 / SIGNATURE SHOWS
            </p>
            <h2 className="font-clash type-h2 font-bold uppercase text-[#F2EFE9] mt-2">
              Six River{" "}
              <span className="font-editorial italic font-normal text-[#C8A15A] lowercase">
                spectacles
              </span>
            </h2>
          </div>
          <p className="font-cabinet text-sm sm:text-base text-[#969C9E] max-w-md">
            Official 99th Regatta lineup on the Mula River — from Olympic-grade daytime sprint
            heats to the nocturnal Mashaal finale.
          </p>
        </div>

        {/* Split Showcase: Giant Numbered Index + Visual Frame */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Numbered Show Titles */}
          <div className="lg:col-span-6 border-t border-[rgba(242,239,233,0.12)] divide-y divide-[rgba(242,239,233,0.12)]">
            {REGATTA_SHOWS.map((show, idx) => {
              const isActive = idx === activeIdx;
              const isFinal = show.id === "mashaal-dance";
              return (
                <button
                  key={show.id}
                  type="button"
                  onClick={() => {
                    playTick(720);
                    setActiveIdx(idx);
                  }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="w-full text-left py-5 sm:py-6 flex items-center justify-between gap-4 group cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`font-plate text-2xl sm:text-3xl transition-colors ${
                        isActive
                          ? isFinal
                            ? "text-[#D94E28]"
                            : "text-[#C8A15A]"
                          : "text-[#969C9E]/45"
                      }`}
                    >
                      {show.number}
                    </span>
                    <div>
                      <h3
                        className={`font-clash text-2xl sm:text-4xl font-bold uppercase transition-all duration-300 ${
                          isActive
                            ? "text-[#F2EFE9] translate-x-1"
                            : "text-stroke-chalk group-hover:text-[#F2EFE9]/75"
                        }`}
                      >
                        {show.title}
                      </h3>
                      {isActive && (
                        <p className="font-cabinet text-xs sm:text-sm text-[#969C9E] mt-2 max-w-md">
                          {show.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                      isActive
                        ? isFinal
                          ? "border-[#D94E28] bg-[#D94E28] text-[#F2EFE9]"
                          : "border-[#C8A15A] bg-[#C8A15A] text-[#0A0A0A]"
                        : "border-[rgba(242,239,233,0.16)] text-[#969C9E] group-hover:border-[#F2EFE9]/40"
                    }`}
                  >
                    <ArrowUpRight weight="light" className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: High-Res Visual + Specs + Inspect Trigger */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-6">
            <div
              data-cursor="INSPECT"
              onClick={() => {
                playTick(800);
                setInspected(active);
              }}
              className="group relative aspect-[4/3] w-full overflow-hidden border border-[rgba(242,239,233,0.18)] bg-[#131618] cursor-pointer"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={active.title}
                  initial={{ opacity: 0.4, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/40" />

              {/* Top Spec Tag */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 font-hud text-[10px] uppercase">
                <span className="bg-[#0A0A0A]/85 border border-[rgba(242,239,233,0.2)] px-3 py-1 text-[#F2EFE9]">
                  FIG. {active.number} / {active.category}
                </span>
                <span className="bg-[#0A0A0A]/85 border border-[rgba(242,239,233,0.2)] px-3 py-1 text-[#C8A15A]">
                  {active.period} · {active.timing}
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-hud text-[10px] uppercase text-[#C8A15A]">
                    {active.highlight}
                  </p>
                  <h4 className="font-clash text-3xl sm:text-4xl font-bold uppercase text-[#F2EFE9] mt-1">
                    {active.title}
                  </h4>
                </div>
                <span className="font-hud text-[10px] uppercase border border-[rgba(242,239,233,0.28)] bg-[#0A0A0A]/80 px-3 py-2 text-[#F2EFE9] group-hover:border-[#C8A15A] transition-colors">
                  INSPECT SHOW
                </span>
              </div>
            </div>

            {/* Technical Spec Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-[rgba(242,239,233,0.14)] bg-[#131618] divide-y sm:divide-y-0 sm:divide-x divide-[rgba(242,239,233,0.12)]">
              <div className="p-4">
                <span className="font-hud text-[9px] uppercase text-[#969C9E] block">
                  TIMING
                </span>
                <span className="font-hud text-xs text-[#F2EFE9] mt-1 block">
                  {active.timing}
                </span>
              </div>
              <div className="p-4">
                <span className="font-hud text-[9px] uppercase text-[#969C9E] block">
                  CRAFT LENGTH
                </span>
                <span className="font-hud text-xs text-[#F2EFE9] mt-1 block">
                  {active.specs.length}
                </span>
              </div>
              <div className="p-4">
                <span className="font-hud text-[9px] uppercase text-[#969C9E] block">
                  CREW
                </span>
                <span className="font-hud text-xs text-[#F2EFE9] mt-1 block">
                  {active.specs.crew}
                </span>
              </div>
              <div className="p-4">
                <span className="font-hud text-[9px] uppercase text-[#969C9E] block">
                  CADENCE
                </span>
                <span className="font-hud text-xs text-[#C8A15A] mt-1 block">
                  {active.specs.strokeRate}
                </span>
              </div>
            </div>

            {/* Video Reel Asset Slot + Inspect CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4 border border-[rgba(242,239,233,0.12)] px-4 py-3 font-hud text-[10px] uppercase text-[#969C9E]">
              <span>{active.videoPlaceholder}</span>
              <button
                type="button"
                onClick={() => {
                  playTick(820);
                  setInspected(active);
                }}
                className="text-[#C8A15A] hover:text-[#F2EFE9] transition-colors cursor-pointer"
              >
                OPEN FULL DOSSIER →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Inspect Show Drawer (igloo-style corner-bracket modal) */}
      <AnimatePresence>
        {inspected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[80] bg-[#0A0A0A]/85 backdrop-blur-md flex justify-end"
            onClick={() => setInspected(null)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              aria-label={`${inspected.title} technical dossier`}
              className="w-full max-w-2xl h-full bg-[#131618] border-l border-[rgba(242,239,233,0.18)] text-[#F2EFE9] overflow-y-auto overscroll-contain p-6 sm:p-10 flex flex-col justify-between"
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-[rgba(242,239,233,0.14)] pb-4">
                  <span className="font-hud text-[11px] uppercase text-[#C8A15A]">
                    ////// SHOW DOSSIER · {inspected.number}
                  </span>
                  <button
                    type="button"
                    onClick={() => setInspected(null)}
                    className="inline-flex items-center gap-2 font-hud text-[11px] uppercase border border-[rgba(242,239,233,0.28)] px-3 py-1.5 hover:border-[#C8A15A] cursor-pointer"
                  >
                    <span>[ CLOSE ]</span>
                    <X weight="light" className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="aspect-[16/9] w-full overflow-hidden border border-[rgba(242,239,233,0.14)]">
                  <img
                    src={inspected.image}
                    alt={inspected.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <div className="font-hud text-[10px] uppercase text-[#969C9E]">
                    {inspected.category} · {inspected.venue} · {inspected.timing}
                  </div>
                  <h3 className="font-clash text-4xl sm:text-5xl font-bold uppercase text-[#F2EFE9]">
                    {inspected.title}
                  </h3>
                  <p className="font-editorial italic text-xl text-[#C8A15A]">
                    {inspected.tagline}
                  </p>
                  <p className="font-cabinet type-body text-[#F2EFE9]/85">
                    {inspected.fullDescription}
                  </p>
                </div>

                {/* Vessel Specs Table */}
                <div className="border-t border-[rgba(242,239,233,0.14)] pt-6">
                  <h4 className="font-hud text-[11px] uppercase text-[#C8A15A] mb-4">
                    VESSEL &amp; PERFORMANCE TELEMETRY
                  </h4>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border border-[rgba(242,239,233,0.12)] p-4 bg-[#0A0A0A]">
                    {Object.entries(inspected.specs).map(([k, v]) => (
                      <div key={k}>
                        <dt className="font-hud text-[9px] uppercase text-[#969C9E]">
                          {k.replace(/([A-Z])/g, " $1")}
                        </dt>
                        <dd className="font-hud text-xs text-[#F2EFE9] mt-0.5">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Rules & History */}
                <div className="space-y-4 border-t border-[rgba(242,239,233,0.14)] pt-6">
                  <h4 className="font-hud text-[11px] uppercase text-[#C8A15A]">
                    REGULATION &amp; HERITAGE NOTES
                  </h4>
                  <ul className="space-y-2 font-cabinet text-sm text-[#969C9E]">
                    {inspected.rules.map((r) => (
                      <li key={r} className="flex gap-2">
                        <span className="text-[#C8A15A]">—</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <blockquote className="border-l border-[#C8A15A] pl-4 font-editorial italic text-lg text-[#F2EFE9]/85">
                    {inspected.historyNote}
                  </blockquote>
                </div>
              </div>

              <div className="mt-10 pt-4 border-t border-[rgba(242,239,233,0.12)] font-hud text-[10px] uppercase text-[#969C9E]">
                {inspected.videoPlaceholder}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
