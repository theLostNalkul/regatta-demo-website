"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRegattaMotion } from "@/components/MotionProvider";
import { CENTURY_MILESTONES } from "@/data/regatta";

gsap.registerPlugin(ScrollTrigger);

export default function CenturyTimeline() {
  const { reducedMotion, playTick } = useRegattaMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeEra, setActiveEra] = useState(0);
  const [progress, setProgress] = useState(0);
  const stRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    if (reducedMotion || !wrapperRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const wrapper = wrapperRef.current;
      if (!track || !wrapper) return;

      const getDistance = () => Math.max(0, track.scrollWidth - wrapper.clientWidth + 64);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: 0.9,
          start: "top top",
          end: () => `+=${getDistance()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            const idx = Math.min(
              CENTURY_MILESTONES.length - 1,
              Math.floor(self.progress * CENTURY_MILESTONES.length)
            );
            setActiveEra((prev) => {
              if (prev !== idx) playTick(580 + idx * 35);
              return idx;
            });
          },
        },
      });

      stRef.current = tween.scrollTrigger ?? null;
      return () => {
        stRef.current = null;
      };
    });

    return () => mm.revert();
  }, [reducedMotion, playTick]);

  const jumpToEra = (index: number) => {
    playTick(700);
    setActiveEra(index);
    const st = stRef.current;
    if (st) {
      const targetProgress = index / Math.max(1, CENTURY_MILESTONES.length - 1);
      const y = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      const el = document.getElementById(CENTURY_MILESTONES[index].id);
      el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <section
      id="timeline"
      aria-label="99-Year Century Timeline"
      className="relative bg-[#0A0A0A] text-[#F2EFE9] border-b border-[rgba(242,239,233,0.12)]"
    >
      <div
        ref={wrapperRef}
        className="relative lg:min-h-screen flex flex-col justify-between py-16 lg:py-20 px-4 sm:px-8 overflow-hidden"
      >
        {/* Top Header + Era Jump Pills */}
        <div className="max-w-[1440px] mx-auto w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[rgba(242,239,233,0.12)] pb-6">
          <div>
            <p className="font-hud type-hud uppercase text-[#C8A15A]">
              CHAPTER 02 / CENTURY ARCHIVE (1928 — 2028)
            </p>
            <h2 className="font-clash type-h2 font-bold uppercase text-[#F2EFE9] mt-2">
              Ninety-Nine Years{" "}
              <span className="font-editorial italic font-normal text-[#C8A15A] lowercase">
                on the water
              </span>
            </h2>
          </div>

          {/* Keyboard-navigable Era Jump Pills */}
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Era jumps">
            {CENTURY_MILESTONES.map((era, idx) => {
              const isActive = idx === activeEra;
              return (
                <button
                  key={era.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => jumpToEra(idx)}
                  className={`px-3 py-1.5 font-hud text-[11px] uppercase border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#F2EFE9] text-[#0A0A0A] border-[#F2EFE9]"
                      : "bg-transparent text-[#969C9E] border-[rgba(242,239,233,0.14)] hover:border-[#C8A15A] hover:text-[#F2EFE9]"
                  }`}
                >
                  {era.year}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Scroll Track (Desktop) / Vertical Ledger (Mobile) */}
        <div className="my-auto py-8 lg:py-10 overflow-visible">
          <div
            ref={trackRef}
            className="flex flex-col lg:flex-row gap-6 lg:gap-8 lg:w-max"
          >
            {CENTURY_MILESTONES.map((era, idx) => (
              <article
                key={era.id}
                id={era.id}
                onMouseEnter={() => setActiveEra(idx)}
                className={`group relative w-full lg:w-[500px] xl:w-[540px] shrink-0 flex flex-col justify-between p-6 sm:p-8 transition-colors ${
                  era.isCentenaryTeaser
                    ? "border border-dashed border-[#C8A15A]/55 bg-[#0D1B22]/45"
                    : "border border-[rgba(242,239,233,0.14)] bg-[#131618]"
                }`}
              >
                {/* Top Plate Row */}
                <div className="flex items-center justify-between border-b border-[rgba(242,239,233,0.12)] pb-3 font-hud text-[10px] uppercase text-[#969C9E]">
                  <span>{era.plate}</span>
                  <span className={era.isCentenaryTeaser ? "text-[#D94E28]" : "text-[#C8A15A]"}>
                    {era.decadeLabel}
                  </span>
                </div>

                {/* Archival Image or Ghosted Centenary Monolith */}
                <div className="relative my-5 h-52 sm:h-60 w-full overflow-hidden border border-[rgba(242,239,233,0.12)] bg-[#0A0A0A]">
                  {era.image ? (
                    <>
                      <img
                        src={era.image}
                        alt={`${era.year} — ${era.title}`}
                        loading="lazy"
                        className="h-full w-full object-cover md:grayscale md:sepia-[.18] md:contrast-110 md:group-hover:grayscale-0 md:group-hover:sepia-0 md:group-hover:scale-105 transition-all duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
                    </>
                  ) : (
                    <div className="h-full w-full flex flex-col items-center justify-center text-center p-6 bg-[radial-gradient(circle_at_center,rgba(200,161,90,0.12),transparent_70%)]">
                      <span className="font-hud text-[10px] uppercase text-[#C8A15A] mb-2">
                        APPROACHING MILESTONE
                      </span>
                      <span className="font-plate text-7xl sm:text-8xl font-black text-stroke-brass">
                        100
                      </span>
                      <span className="font-editorial italic text-xl text-[#F2EFE9]/80 mt-2">
                        Centenary Horizon
                      </span>
                    </div>
                  )}

                  {/* Giant Year Stamp */}
                  <div className="absolute bottom-2 left-4 font-plate text-6xl sm:text-7xl font-black text-[#F2EFE9] leading-none pointer-events-none">
                    {era.year}
                  </div>
                </div>

                {/* Copy & Highlights */}
                <div className="space-y-3">
                  <h3 className="font-clash text-2xl sm:text-3xl font-semibold uppercase text-[#F2EFE9]">
                    {era.title}
                  </h3>
                  <p className="font-editorial italic text-lg text-[#C8A15A]">
                    {era.subtitle}
                  </p>
                  <p className="font-cabinet text-sm text-[#969C9E] leading-relaxed">
                    {era.text}
                  </p>
                </div>

                <ul className="mt-5 pt-4 border-t border-[rgba(242,239,233,0.1)] space-y-1.5 font-hud text-[10px] text-[#F2EFE9]/80">
                  {era.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#C8A15A]">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 font-hud text-[9px] uppercase text-[#969C9E]/75">
                  SOURCE: {era.sourceNote}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Fixed Bottom Brass Progress Needle */}
        <div className="max-w-[1440px] mx-auto w-full pt-4 border-t border-[rgba(242,239,233,0.12)]">
          <div className="flex items-center justify-between font-hud text-[10px] uppercase text-[#969C9E] mb-2">
            <span>
              ACTIVE PLATE: {CENTURY_MILESTONES[activeEra]?.year} ·{" "}
              {CENTURY_MILESTONES[activeEra]?.title}
            </span>
            <span className="text-[#C8A15A]">
              {String(activeEra + 1).padStart(2, "0")} /{" "}
              {String(CENTURY_MILESTONES.length).padStart(2, "0")}
            </span>
          </div>
          <div className="relative h-[2px] w-full bg-[rgba(242,239,233,0.12)]">
            <div
              className="absolute left-0 top-0 h-full bg-[#C8A15A] transition-all duration-150"
              style={{
                width: `${Math.max(
                  10,
                  progress > 0
                    ? progress * 100
                    : ((activeEra + 1) / CENTURY_MILESTONES.length) * 100
                )}%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
