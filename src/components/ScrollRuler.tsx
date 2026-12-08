"use client";

import { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "hero", label: "00" },
  { id: "inauguration", label: "01" },
  { id: "legacy", label: "02" },
  { id: "events", label: "03" },
  { id: "gallery", label: "04" },
  { id: "team", label: "05" },
  { id: "sponsors", label: "06" },
];

export default function ScrollRuler() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.min(1, Math.max(0, window.scrollY / docHeight));
      setProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeIdx = Math.min(
    CHAPTERS.length - 1,
    Math.floor(progress * CHAPTERS.length)
  );

  return (
    <aside
      aria-label="Scroll progress ruler"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2 select-none"
    >
      <div className="font-mono-tech text-[10px] tracking-widest text-[#FF4D00] mb-1 bg-[#F4F3EF]/80 backdrop-blur-sm px-1.5 py-0.5 rounded">
        {String(Math.round(progress * 99)).padStart(2, "0")}/99
      </div>

      <div className="flex flex-col items-end gap-1.5 py-2 px-2 rounded-full bg-white/60 backdrop-blur-md border border-black/10 shadow-sm">
        {CHAPTERS.map((ch, idx) => {
          const isActive = idx === activeIdx;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              title={`Chapter ${ch.label}`}
              className="group flex items-center gap-1.5 py-1"
            >
              <span
                className={`font-mono-tech text-[9px] transition-colors ${
                  isActive
                    ? "text-[#FF4D00] font-bold"
                    : "text-black/40 group-hover:text-black"
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`block h-[1.5px] transition-all duration-300 ${
                  isActive
                    ? "w-5 bg-[#FF4D00]"
                    : "w-2.5 bg-black/25 group-hover:w-4 group-hover:bg-black/60"
                }`}
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
}
