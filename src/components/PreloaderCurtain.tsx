"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRegattaMotion } from "@/components/MotionProvider";

const SESSION_KEY = "regatta99_nocturnal_curtain_seen";
const ROLL_MS = 1450;
const SETTLE_MS = 320;

export default function PreloaderCurtain() {
  const { reducedMotion } = useRegattaMotion();
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      return;
    }

    setVisible(true);
    let rafId = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ROLL_MS);
      // Weighted stroke acceleration then graceful deceleration to 99
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(eased * 99);
      setCount(next);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        settleTimer = setTimeout(() => {
          setVisible(false);
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
          } catch {
            // ignore storage errors
          }
        }, SETTLE_MS);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      if (settleTimer) clearTimeout(settleTimer);
    };
  }, [reducedMotion]);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
  };

  const progressPct = Math.min(100, (count / 99) * 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0A0A0A] text-[#F2EFE9] p-6 sm:p-10 select-none"
          aria-label="Loading 99th COEP Regatta"
        >
          {/* Top Crosshair Ledger */}
          <div className="flex items-center justify-between border-b border-[rgba(242,239,233,0.12)] pb-4 font-hud text-[11px] uppercase text-[#969C9E]">
            <span>COEP BOAT CLUB · ARCHIVE</span>
            <button
              type="button"
              onClick={dismiss}
              className="text-[#969C9E] hover:text-[#C8A15A] transition-colors cursor-pointer"
            >
              [ SKIP ]
            </button>
          </div>

          {/* Centered Monumental Counter with Hairline Crosshairs */}
          <div className="relative my-auto flex flex-col items-center justify-center">
            {/* Crosshair Ticks */}
            <div className="relative flex flex-col items-center px-10 py-8 border border-[rgba(242,239,233,0.12)]">
              <span
                aria-hidden="true"
                className="absolute -left-2 -top-2 h-4 w-4 border-l border-t border-[#C8A15A]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-2 -top-2 h-4 w-4 border-r border-t border-[#C8A15A]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-2 -left-2 h-4 w-4 border-b border-l border-[#C8A15A]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-2 -right-2 h-4 w-4 border-b border-r border-[#C8A15A]"
              />

              <span className="font-hud text-[10px] uppercase text-[#C8A15A] mb-3">
                EDITION COUNT · 1928 — 2027
              </span>

              <div className="font-plate text-[24vw] sm:text-[15vw] lg:text-[11rem] font-extrabold text-[#F2EFE9] leading-[0.82] tracking-tight tabular-nums">
                {String(count).padStart(2, "0")}
              </div>

              {/* Brass Water-Level Progress Rule */}
              <div className="mt-6 w-48 sm:w-64 h-[1px] bg-[rgba(242,239,233,0.14)] overflow-hidden">
                <div
                  className="h-full bg-[#C8A15A] transition-none"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <p className="mt-4 font-hud text-[10px] sm:text-[11px] uppercase text-[#969C9E] text-center">
                EST. 1928 · MULA RIVER, PUNE · 99TH EDITION
              </p>
            </div>
          </div>

          {/* Bottom Telemetry */}
          <div className="flex items-center justify-between border-t border-[rgba(242,239,233,0.12)] pt-4 font-hud text-[10px] uppercase text-[#969C9E]">
            <span>99TH REGATTA — FORGED IN LEGACY</span>
            <span className="text-[#C8A15A]">CENTENARY THRESHOLD</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
