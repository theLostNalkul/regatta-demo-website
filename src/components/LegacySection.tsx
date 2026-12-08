"use client";

import { motion } from "framer-motion";
import { LEGACY_STATS } from "@/data/regatta";

export default function LegacySection() {
  return (
    <section
      id="legacy"
      className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#EAE7DF] hairline-t"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#FF4D00]">
              Chapter 02 · Heritage Archive
            </span>
            <h2 className="font-display text-5xl sm:text-6xl font-normal text-[#0A0A0A] leading-[0.98]">
              Born on the Mula, <span className="italic text-[#B8863B]">1928</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#0A0A0A]/70 leading-relaxed">
            Recognized in the Limca Book of Records as India&apos;s longest-running college
            festival—hosted continuously by COEP Technological University&apos;s Boat Club.
          </p>
        </div>

        {/* Architectural 1px Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-black/15 bg-[#F4F3EF]">
          {LEGACY_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="p-8 sm:p-10 border-b sm:border-b-0 sm:border-r last:border-r-0 border-black/15 flex flex-col justify-between min-h-[210px] hover:bg-white transition-colors"
            >
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#0A0A0A]/45">
                0{idx + 1} · Milestone
              </span>
              <div className="my-4">
                <div className="font-display text-5xl sm:text-6xl font-semibold text-[#0A0A0A] tracking-tight">
                  {stat.value}
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold text-[#0A0A0A]">{stat.label}</div>
                <div className="text-xs text-[#0A0A0A]/55 mt-0.5">{stat.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Archival Pull Quote */}
        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <blockquote className="font-display italic text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-snug">
              &ldquo;Every stroke a story, every wave a memory—ninety-nine editions etched into
              the living waters of Pune.&rdquo;
            </blockquote>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#0A0A0A]/55">
              COEP Boat Club · Shivajinagar
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
