"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { REGATTA_EVENTS } from "@/data/regatta";

export default function EventsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = REGATTA_EVENTS[activeIndex];

  return (
    <section
      id="events"
      className="relative py-28 sm:py-36 px-4 sm:px-8 bg-[#050505] text-[#F4F3EF] dark-grain overflow-hidden"
    >
      {/* Subtle Ambient Fire Glow */}
      <div className="absolute -top-40 right-1/4 h-[460px] w-[460px] rounded-full bg-[#FF4D00]/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div className="space-y-3">
            <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#FF4D00]">
              Chapter 03 · Nocturnal Shift
            </span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-normal text-white leading-[0.95]">
              Five <span className="italic text-[#C89D54]">Spectacles</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-white/60 leading-relaxed">
            Select an exhibition piece below to fan through the signature water performances of
            the 99th COEP Regatta.
          </p>
        </div>

        {/* Interactive Split: Index List + Fanned Photo Deck */}
        <div className="grid lg:grid-cols-12 gap-12 pt-12 items-center">
          {/* Event Rows */}
          <div className="lg:col-span-6 divide-y divide-white/12 border-b border-white/12">
            {REGATTA_EVENTS.map((ev, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="w-full text-left py-5 sm:py-6 flex items-center justify-between gap-4 group cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`font-mono-tech text-xs transition-colors ${
                        isActive ? "text-[#FF4D00]" : "text-white/35"
                      }`}
                    >
                      {ev.number}
                    </span>
                    <div>
                      <h3
                        className={`font-display text-3xl sm:text-4xl transition-all ${
                          isActive
                            ? "text-white italic translate-x-1"
                            : "text-white/55 group-hover:text-white/85"
                        }`}
                      >
                        {ev.title}
                      </h3>
                      {isActive && (
                        <p className="text-xs sm:text-sm text-white/65 mt-1.5 max-w-md">
                          {ev.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isActive
                        ? "border-[#FF4D00] bg-[#FF4D00] text-white"
                        : "border-white/15 text-white/40 group-hover:border-white/40"
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Fanned Spatial Card Deck (premotio-inspired) */}
          <div className="lg:col-span-6 relative h-[420px] sm:h-[500px] flex items-center justify-center">
            {REGATTA_EVENTS.map((ev, idx) => {
              const offset = idx - activeIndex;
              const isFront = offset === 0;
              return (
                <motion.div
                  key={ev.id}
                  onClick={() => setActiveIndex(idx)}
                  animate={{
                    rotate: offset * 5,
                    x: offset * 20,
                    y: Math.abs(offset) * 14,
                    scale: isFront ? 1 : Math.max(0.84, 1 - Math.abs(offset) * 0.06),
                    opacity: Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.22,
                    zIndex: REGATTA_EVENTS.length - Math.abs(offset),
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  className="absolute w-[235px] sm:w-[350px] aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 bg-[#111] shadow-[0_25px_70px_rgba(0,0,0,0.85)] cursor-pointer"
                >
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white border border-white/15">
                      {ev.number} · {ev.category}
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF4D00]">
                      {ev.highlight}
                    </p>
                    <h4 className="font-display text-3xl text-white mt-0.5">{ev.title}</h4>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Active Event Mobile Caption */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tech text-white/50">
          <span>Active Exhibit: {active.title}</span>
          <span>COEP Boat Club · Mula River</span>
        </div>
      </div>
    </section>
  );
}
