"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin, Calendar } from "lucide-react";
import { REGATTA_CONFIG } from "@/data/regatta";

const FLOATING_CARDS = [
  {
    src: "/events/kayak.jpg",
    label: "01 / Kayak Ballet",
    pos: "top-[19%] left-[4%] lg:left-[5%] -rotate-6",
    size: "w-36 sm:w-44 lg:w-52 aspect-[4/5]",
    speed: -40,
  },
  {
    src: "/events/mashaal.jpg",
    label: "05 / Mashaal Dance",
    pos: "top-[18%] right-[4%] lg:right-[5%] rotate-6",
    size: "w-36 sm:w-48 lg:w-56 aspect-[4/5]",
    speed: -70,
  },
  {
    src: "/events/shell.jpg",
    label: "02 / Shell Games",
    pos: "bottom-[14%] left-[3%] lg:left-[7%] rotate-3",
    size: "w-40 sm:w-52 lg:w-56 aspect-[5/4]",
    speed: 55,
  },
  {
    src: "/gallery/15.jpg",
    label: "99th / Riverfront",
    pos: "bottom-[13%] right-[3%] lg:right-[7%] -rotate-3",
    size: "w-36 sm:w-48 lg:w-52 aspect-[5/4]",
    speed: 40,
  },
];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const ySlow = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yFast = useTransform(scrollYProgress, [0, 1], [0, -70]);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 18;
      const ny = (e.clientY / window.innerHeight - 0.5) * 18;
      setMouse({ x: nx, y: ny });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 px-4 sm:px-8 overflow-hidden bg-[#F4F3EF] paper-grain"
    >
      {/* Top Architectural Metadata Row */}
      <div className="relative z-20 max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#0A0A0A]/60 border-b border-black/10 pb-4">
        <span>COEP Technological University · Boat Club</span>
        <span>Exhibition 099 · Est. 1928</span>
      </div>

      {/* Floating Drifting Photo Cards (Desktop & Tablet) */}
      <div className="hidden md:block pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {FLOATING_CARDS.map((card, i) => (
          <motion.div
            key={card.src}
            style={{
              y: i % 2 === 0 ? ySlow : yFast,
              x: mouse.x * (i % 2 === 0 ? 0.6 : -0.5),
            }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12 * i }}
            className={`absolute ${card.pos} ${card.size} pointer-events-auto group`}
          >
            <div className="h-full w-full rounded-2xl overflow-hidden bg-white p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.14)] border border-black/10 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-0">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <img
                  src={card.src}
                  alt={card.label}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-2.5">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-white/90">
                    {card.label}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Monumental Centerpiece Typography */}
      <div className="relative z-20 max-w-5xl mx-auto my-auto text-center py-8 sm:py-12">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono-tech text-xs uppercase tracking-[0.32em] text-[#FF4D00] mb-5"
        >
          Grand Inauguration · {REGATTA_CONFIG.inauguration.season}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="text-[#0A0A0A] leading-[0.88] tracking-tight"
        >
          <span className="font-display block text-[20vw] sm:text-[13vw] lg:text-[11rem] font-light">
            99<span className="italic text-[#B8863B]">th</span>
          </span>
          <span className="block text-[11vw] sm:text-[7.5vw] lg:text-[6.25rem] font-bold tracking-[-0.04em] uppercase mt-1">
            COEP Regatta
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18 }}
          className="font-display italic text-2xl sm:text-4xl text-[#0A0A0A]/80 mt-4"
        >
          &ldquo;{REGATTA_CONFIG.themeTitle}&rdquo;
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.28 }}
          className="max-w-lg mx-auto text-sm sm:text-base text-[#0A0A0A]/65 mt-5 leading-relaxed"
        >
          India&apos;s longest-running college festival returns to the Mula River. A digital
          exhibition unveiling the 99th season before the centenary.
        </motion.p>

        {/* Mobile Photo Strip */}
        <div className="md:hidden grid grid-cols-2 gap-3 mt-8">
          {FLOATING_CARDS.slice(0, 2).map((card) => (
            <div
              key={card.src}
              className="rounded-2xl overflow-hidden bg-white p-1 border border-black/10 shadow-md aspect-[4/3]"
            >
              <img
                src={card.src}
                alt={card.label}
                className="h-full w-full object-cover rounded-xl"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar with 100yearsmonet-style Circular ENTER Trigger */}
      <div className="relative z-20 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-black/10 pt-5">
        <div className="flex items-center gap-2 text-xs text-[#0A0A0A]/70 font-mono-tech uppercase tracking-wider">
          <Calendar className="h-3.5 w-3.5 text-[#FF4D00]" />
          <span>{REGATTA_CONFIG.inauguration.dateDisplay}</span>
        </div>

        <a
          href="#inauguration"
          className="group inline-flex flex-col items-center gap-1.5 text-[#0A0A0A]"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-black/25 bg-white/70 backdrop-blur-sm group-hover:bg-[#0A0A0A] group-hover:text-[#F4F3EF] group-hover:scale-105 transition-all duration-300 shadow-sm">
            <ArrowDown className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
          </span>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em]">
            Enter Exhibition
          </span>
        </a>

        <div className="flex items-center gap-2 text-xs text-[#0A0A0A]/70 font-mono-tech uppercase tracking-wider">
          <MapPin className="h-3.5 w-3.5 text-[#FF4D00]" />
          <span>Mula River · Shivajinagar</span>
        </div>
      </div>
    </section>
  );
}
