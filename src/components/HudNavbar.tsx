"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { useRegattaMotion } from "@/components/MotionProvider";
import { REGATTA_CONFIG } from "@/data/regatta";

const NAV_ITEMS = [
  { id: "legacy", code: "01", label: "Legacy", href: "/#legacy" },
  { id: "shows", code: "02", label: "Shows", href: "/#shows" },
  { id: "archive", code: "03", label: "Archive", href: "/#archive" },
  { id: "legends", code: "04", label: "Legends", href: "/#legends" },
  { id: "team", code: "05", label: "Team", href: "/team" },
  { id: "partners", code: "06", label: "Partners", href: "/#partners" },
  { id: "visit", code: "07", label: "Visit", href: "/#visit" },
];

export default function HudNavbar() {
  const pathname = usePathname();
  const { audioEnabled, toggleAudio, playTick, scrollTo } = useRegattaMotion();
  const [activeId, setActiveId] = useState<string>("legacy");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/team") {
      setActiveId("team");
      return;
    }
    if (pathname === "/gallery") {
      setActiveId("archive");
      return;
    }

    const sectionIds = ["legacy", "shows", "archive", "legends", "team", "partners", "visit"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof NAV_ITEMS)[number]
  ) => {
    playTick(760);
    setMobileOpen(false);
    if (pathname === "/" && item.href.startsWith("/#")) {
      e.preventDefault();
      const targetId = item.href.replace("/#", "#");
      scrollTo(targetId);
    }
  };

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
          {/* Left: Dark-Mark 99th Regatta Emblem */}
          <Link
            href="/"
            onClick={() => playTick(620)}
            aria-label={REGATTA_CONFIG.brandMarkText}
            className="pointer-events-auto group flex items-center gap-3 bg-[#0A0A0A]/85 backdrop-blur-md border border-[rgba(242,239,233,0.14)] px-3.5 py-2 hover:border-[#C8A15A]/60 transition-colors"
          >
            <img
              src="/logo_99.png"
              alt="99TH REGATTA — FORGED IN LEGACY"
              className="h-7 sm:h-8 w-auto object-contain brightness-0 invert opacity-95 group-hover:opacity-100 transition-opacity"
            />
            <span className="hidden xl:inline-block border-l border-[rgba(242,239,233,0.16)] pl-3 font-hud text-[10px] uppercase text-[#969C9E]">
              EST. 1928
            </span>
          </Link>

          {/* Center: Translucent Obsidian Capsule (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="pointer-events-auto hidden lg:flex items-center gap-1 bg-[#0A0A0A]/80 backdrop-blur-md border border-[rgba(242,239,233,0.14)] px-2 py-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`relative flex items-center gap-2 px-3 py-1.5 font-hud text-[11px] uppercase transition-colors ${
                    isActive
                      ? "text-[#F2EFE9]"
                      : "text-[#969C9E] hover:text-[#F2EFE9]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                      isActive ? "bg-[#C8A15A] scale-100" : "bg-transparent scale-0"
                    }`}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Audio Toggle + Schedule CTA + Mobile Index Trigger */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => void toggleAudio()}
              aria-pressed={audioEnabled}
              aria-label={audioEnabled ? "Mute ambient river audio" : "Enable ambient river audio"}
              className="flex items-center gap-2 bg-[#0A0A0A]/85 backdrop-blur-md border border-[rgba(242,239,233,0.14)] px-3 py-2 font-hud text-[10px] uppercase text-[#F2EFE9] hover:border-[#C8A15A] transition-colors cursor-pointer"
            >
              <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                {[0.55, 1, 0.7, 0.85].map((h, i) => (
                  <span
                    key={i}
                    className={`w-[1.5px] transition-all duration-300 ${
                      audioEnabled
                        ? "bg-[#C8A15A] animate-pulse"
                        : "bg-[#969C9E]/60"
                    }`}
                    style={{
                      height: audioEnabled ? `${Math.round(h * 12)}px` : "3px",
                      animationDelay: `${i * 140}ms`,
                    }}
                  />
                ))}
              </span>
              <span className="hidden sm:inline">
                {audioEnabled ? "SOUND ON" : "SOUND OFF"}
              </span>
            </button>

            <Link
              href={pathname === "/" ? "#visit" : "/#visit"}
              onClick={(e) => {
                playTick(820);
                if (pathname === "/") {
                  e.preventDefault();
                  scrollTo("#visit");
                }
              }}
              className="hidden sm:inline-flex items-center gap-2 bg-[#F2EFE9] text-[#0A0A0A] border border-[#F2EFE9] px-3.5 py-2 font-hud text-[10px] uppercase hover:bg-[#D94E28] hover:border-[#D94E28] hover:text-[#F2EFE9] transition-colors"
            >
              <span>Schedule</span>
              <ArrowUpRight weight="light" className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => {
                playTick(680);
                setMobileOpen((prev) => !prev);
              }}
              aria-label="Open Navigation Index"
              aria-expanded={mobileOpen}
              className="lg:hidden flex items-center justify-center bg-[#0A0A0A]/85 backdrop-blur-md border border-[rgba(242,239,233,0.18)] p-2.5 text-[#F2EFE9] hover:border-[#C8A15A] transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X weight="light" className="h-4 w-4" />
              ) : (
                <List weight="light" className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Brutalist Index Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#0A0A0A] text-[#F2EFE9] pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div className="border-t border-[rgba(242,239,233,0.12)] divide-y divide-[rgba(242,239,233,0.12)]">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.35 }}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className="flex items-baseline justify-between py-4 group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-plate text-2xl text-[#C8A15A]">
                        {item.code}
                      </span>
                      <span className="font-clash text-3xl uppercase text-[#F2EFE9] group-hover:text-[#C8A15A] transition-colors">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      weight="thin"
                      className="h-5 w-5 text-[#969C9E] group-hover:text-[#D94E28]"
                    />
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="pt-6 border-t border-[rgba(242,239,233,0.12)] flex flex-col gap-2 font-hud text-[10px] uppercase text-[#969C9E]">
              <span>{REGATTA_CONFIG.coordinates} · MULA RIVER, PUNE</span>
              <span>{REGATTA_CONFIG.contact.email}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
