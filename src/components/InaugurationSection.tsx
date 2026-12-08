"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import { INAUGURATION_TIMELINE, REGATTA_CONFIG } from "@/data/regatta";

function getTimeRemaining(targetIso: string) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
  };
}

export default function InaugurationSection() {
  const [countdown, setCountdown] = useState<{
    days: number;
    hours: number;
    minutes: number;
  } | null>(null);

  useEffect(() => {
    const update = () =>
      setCountdown(getTimeRemaining(REGATTA_CONFIG.inauguration.countdownTargetIso));
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="inauguration"
      className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#F4F3EF] hairline-t"
    >
      <div className="max-w-7xl mx-auto">
        {/* Chapter Header */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#FF4D00]">
              Chapter 01 · The Inauguration
            </div>

            <h2 className="font-display text-5xl sm:text-6xl font-normal text-[#0A0A0A] leading-[0.98]">
              Where 99 Years <span className="italic text-[#B8863B]">Ignite</span> the River
            </h2>

            <p className="text-[#0A0A0A]/70 text-base leading-relaxed">
              The Inauguration Ceremony opens the 99th COEP Regatta season—uniting Boat Club
              generations, alumni, and students along the historic Mula waterfront for the
              ceremonial Mashaal lighting and theme reveal.
            </p>

            {/* Hairline Metadata Table */}
            <div className="border-t border-black/15 divide-y divide-black/15 text-sm">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#0A0A0A]/50">
                  Date
                </span>
                <span className="font-medium text-[#0A0A0A]">
                  {REGATTA_CONFIG.inauguration.dateDisplay}
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#0A0A0A]/50">
                  Time
                </span>
                <span className="font-medium text-[#0A0A0A]">
                  {REGATTA_CONFIG.inauguration.timeDisplay}
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#0A0A0A]/50">
                  Venue
                </span>
                <span className="font-medium text-[#0A0A0A] text-right">
                  {REGATTA_CONFIG.inauguration.venue}
                </span>
              </div>
            </div>

            {/* Countdown Strip */}
            {countdown ? (
              <div className="grid grid-cols-3 border border-black/15 bg-white/60 rounded-2xl overflow-hidden">
                <div className="p-4 text-center border-r border-black/10">
                  <div className="font-display text-3xl sm:text-4xl font-semibold text-[#0A0A0A] tabular-nums">
                    {countdown.days}
                  </div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#0A0A0A]/50 mt-1">
                    Days
                  </div>
                </div>
                <div className="p-4 text-center border-r border-black/10">
                  <div className="font-display text-3xl sm:text-4xl font-semibold text-[#0A0A0A] tabular-nums">
                    {String(countdown.hours).padStart(2, "0")}
                  </div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#0A0A0A]/50 mt-1">
                    Hours
                  </div>
                </div>
                <div className="p-4 text-center">
                  <div className="font-display text-3xl sm:text-4xl font-semibold text-[#FF4D00] tabular-nums">
                    {String(countdown.minutes).padStart(2, "0")}
                  </div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#0A0A0A]/50 mt-1">
                    Mins
                  </div>
                </div>
              </div>
            ) : (
              <div className="border border-black/15 bg-white/60 rounded-2xl p-4 text-center font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF4D00]">
                99th Season Inaugurated · 9 December 2026
              </div>
            )}

            <a
              href={REGATTA_CONFIG.inauguration.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-xs font-medium uppercase tracking-wider text-[#F4F3EF] hover:bg-[#FF4D00] transition-colors"
            >
              <Compass className="h-3.5 w-3.5" />
              Directions to Boat Club
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Right Column: Hairline Ceremony Timeline */}
          <div className="lg:col-span-7 border-t border-black/15">
            {INAUGURATION_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group border-b border-black/15 py-8 sm:py-10 grid sm:grid-cols-12 gap-4 items-start hover:bg-white/50 px-4 -mx-4 rounded-2xl transition-colors"
              >
                <div className="sm:col-span-3 flex sm:flex-col justify-between gap-1">
                  <span className="font-display text-4xl font-light text-[#0A0A0A]/25 group-hover:text-[#FF4D00] transition-colors">
                    0{idx + 1}
                  </span>
                  <span className="font-mono-tech text-xs text-[#0A0A0A] font-medium">
                    {item.time}
                  </span>
                </div>

                <div className="sm:col-span-9 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0A0A]">
                      {item.title}
                    </h3>
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-black/15 text-[#0A0A0A]/60">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[#0A0A0A]/65 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
