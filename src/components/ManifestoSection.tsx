"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRegattaMotion } from "@/components/MotionProvider";
import { MANIFESTO_COPY, PROLOGUE_PROOF_POINTS } from "@/data/regatta";

gsap.registerPlugin(ScrollTrigger);

export default function ManifestoSection() {
  const { reducedMotion } = useRegattaMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  const words = MANIFESTO_COPY.split(" ");

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const targets = wordsRef.current.filter(Boolean);
      gsap.fromTo(
        targets,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            end: "center 38%",
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="legacy"
      ref={sectionRef}
      className="relative bg-[#0A0A0A] text-[#F2EFE9] py-[14vh] sm:py-[18vh] px-4 sm:px-8 border-b border-[rgba(242,239,233,0.12)]"
    >
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Chapter Rail */}
        <div className="lg:col-span-3 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <p className="font-hud type-hud uppercase text-[#C8A15A]">
              CHAPTER 01 / PROLOGUE
            </p>
            <p className="font-hud text-[11px] uppercase text-[#969C9E]">
              MULA RIVER CHRONICLE
            </p>
          </div>
          <div className="hidden lg:block border-l border-[rgba(242,239,233,0.16)] pl-4 font-hud text-[10px] uppercase text-[#969C9E] max-w-[22ch]">
            INDIA&apos;S OLDEST CONSECUTIVELY RUNNING COLLEGE FESTIVAL
          </div>
        </div>

        {/* Center-Right Scrubbed Editorial Manifesto */}
        <div className="lg:col-span-9 space-y-16">
          <p className="font-clash type-lead font-medium leading-[1.28] tracking-[-0.02em] text-[#F2EFE9]">
            {words.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                ref={(el) => {
                  wordsRef.current[idx] = el;
                }}
                className={reducedMotion ? "opacity-100" : "opacity-[0.22]"}
              >
                {word}{" "}
              </span>
            ))}
          </p>

          {/* 3 Razor-Thin Proof-Point Stat Strips */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-[rgba(242,239,233,0.12)] divide-y sm:divide-y-0 sm:divide-x divide-[rgba(242,239,233,0.12)]">
            {PROLOGUE_PROOF_POINTS.map((stat) => (
              <div key={stat.label} className="py-8 sm:px-8 first:sm:pl-0 last:sm:pr-0">
                <div className="flex items-baseline gap-3">
                  <span className="font-plate text-6xl sm:text-7xl font-extrabold text-[#F2EFE9]">
                    {stat.value}
                  </span>
                  <span className="font-editorial italic text-xl text-[#C8A15A]">
                    {stat.unit}
                  </span>
                </div>
                <div className="mt-3 font-hud text-xs uppercase text-[#F2EFE9]">
                  {stat.label}
                </div>
                <div className="mt-1 font-hud text-[10px] uppercase text-[#969C9E]">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
