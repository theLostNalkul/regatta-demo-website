"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const START_YEAR = 1928;
const END_YEAR = 2027;
const TOTAL_STEPS = END_YEAR - START_YEAR; // 99 steps
const ROLL_DURATION_MS = 2800; // Deliberate, exhibition-paced roll
const SETTLE_PAUSE_MS = 650;
const SESSION_KEY = "regatta99_intro_v2_seen";

export default function CurtainReveal() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const seen = sessionStorage.getItem(SESSION_KEY);
    if (seen) return;

    setVisible(true);
    let rafId = 0;
    let closeTimer: ReturnType<typeof setTimeout> | undefined;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / ROLL_DURATION_MS);
      // Smooth ease-out curve so it glides briskly through mid-century and settles gently on 2027 / 099
      const eased = 1 - Math.pow(1 - progress, 2.6);
      const nextStep = Math.round(eased * TOTAL_STEPS);
      setStep(nextStep);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimer = setTimeout(() => {
          setVisible(false);
          sessionStorage.setItem(SESSION_KEY, "1");
        }, SETTLE_PAUSE_MS);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (closeTimer) clearTimeout(closeTimer);
    };
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem(SESSION_KEY, "1");
  };

  const currentYear = START_YEAR + step;
  const currentEdition = Math.max(1, step);
  const isComplete = step >= TOTAL_STEPS;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0A0A0A] text-[#F4F3EF] p-6 sm:p-10"
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.25em] text-[#F4F3EF]/60">
            <span>COEP Boat Club · Mula River</span>
            <button
              type="button"
              onClick={dismiss}
              className="hover:text-[#FF4D00] transition-colors cursor-pointer"
            >
              Skip [×]
            </button>
          </div>

          <div className="flex flex-col items-center justify-center text-center my-auto space-y-5">
            <p className="font-mono-tech text-xs uppercase tracking-[0.35em] text-[#C89D54]">
              Exhibition Chronicle · {START_YEAR} — {END_YEAR}
            </p>

            {/* Primary Year Roll: 1928 -> 2027 */}
            <div
              className={`font-display text-[20vw] sm:text-[14vw] leading-none font-light tracking-tight tabular-nums transition-colors duration-300 ${
                isComplete ? "text-[#F4F3EF]" : "text-[#F4F3EF]/90"
              }`}
            >
              {currentYear}
            </div>

            {/* Edition Roll Below: 001 -> 099 */}
            <div className="flex items-center gap-4 border-t border-white/15 pt-5 px-6">
              <span className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#F4F3EF]/55">
                Edition
              </span>
              <span
                className={`font-display text-4xl sm:text-5xl italic tabular-nums transition-colors duration-300 ${
                  isComplete ? "text-[#FF4D00]" : "text-[#C89D54]"
                }`}
              >
                {String(currentEdition).padStart(3, "0")}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F4F3EF]/50">
            <span>Towards the Centenary</span>
            <span>99th Edition Inauguration</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
