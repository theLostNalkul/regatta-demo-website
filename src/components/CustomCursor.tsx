"use client";

import { useEffect, useRef, useState } from "react";
import { useRegattaMotion } from "@/components/MotionProvider";

export default function CustomCursor() {
  const { reducedMotion } = useRegattaMotion();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setEnabled(false);
      return;
    }
    const finePointer = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(finePointer.matches);
    update();
    finePointer.addEventListener("change", update);
    return () => finePointer.removeEventListener("change", update);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const el = (e.target as HTMLElement | null)?.closest("[data-cursor]");
      const nextLabel = el?.getAttribute("data-cursor") ?? "";
      setLabel(nextLabel);
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  const hasLabel = Boolean(label);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[95] -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-300 ease-out ${
          hasLabel
            ? "h-16 w-16 border-[#C8A15A] bg-[#0A0A0A]/85 backdrop-blur-sm"
            : "h-5 w-5 border-[#F2EFE9]/45 bg-transparent"
        }`}
      >
        {hasLabel && (
          <span className="font-hud text-[9px] uppercase tracking-[0.18em] text-[#F2EFE9]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
