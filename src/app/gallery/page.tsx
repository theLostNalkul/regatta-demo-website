"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react";
import HudNavbar from "@/components/HudNavbar";
import CentenaryFooter from "@/components/CentenaryFooter";
import { useRegattaMotion } from "@/components/MotionProvider";
import { GALLERY_IMAGES } from "@/data/regatta";

const CATEGORIES = [
  "All",
  "Highlights",
  "Night Show",
  "Mashaal",
  "Kayak Ballet",
  "Shell Games",
  "Punts",
  "Crowd",
] as const;

export default function GalleryPage() {
  const { playTick } = useRegattaMotion();
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, filtered.length]);

  const activeFrame =
    selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F2EFE9]">
      <HudNavbar />

      <main className="pt-32 pb-28 max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="space-y-6 mb-10 border-b border-[rgba(242,239,233,0.12)] pb-10">
          <Link
            href="/#archive"
            onClick={() => playTick(660)}
            className="inline-flex items-center gap-2 font-hud text-[11px] uppercase text-[#969C9E] hover:text-[#C8A15A] transition-colors"
          >
            <ArrowLeft weight="light" className="h-3.5 w-3.5" />
            <span>RETURN TO RIVER JOURNEY</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-hud type-hud uppercase text-[#C8A15A]">
                OFFICIAL VISUAL ARCHIVE · COEP BOAT CLUB
              </p>
              <h1 className="font-clash type-h2 font-bold uppercase text-[#F2EFE9] mt-2">
                Media{" "}
                <span className="font-editorial italic font-normal text-[#C8A15A] lowercase">
                  vault
                </span>
              </h1>
            </div>
            <p className="font-cabinet text-sm sm:text-base text-[#969C9E] max-w-md">
              All {GALLERY_IMAGES.length} cataloged archival plates from the Mula River —
              daylight racing shells, twilight punts, and the nocturnal Mashaal glow.
            </p>
          </div>

          {/* Hairline Filter Tabs */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-4 border-t border-[rgba(242,239,233,0.12)]">
            {CATEGORIES.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playTick(700);
                    setActiveCategory(cat);
                    setSelectedIndex(null);
                  }}
                  className={`relative pb-1 font-hud text-[11px] uppercase transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#C8A15A] border-b border-[#C8A15A]"
                      : "text-[#969C9E] hover:text-[#F2EFE9]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sharp Contact-Sheet Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((frame, idx) => (
            <button
              key={frame.id}
              type="button"
              data-cursor="VIEW"
              onClick={() => {
                playTick(760);
                setSelectedIndex(idx);
              }}
              className="group relative aspect-[4/3] w-full overflow-hidden border border-[rgba(242,239,233,0.14)] bg-[#131618] text-left cursor-pointer"
            >
              <img
                src={frame.src}
                alt={frame.alt}
                loading="lazy"
                className="h-full w-full object-cover md:grayscale-[25%] md:group-hover:grayscale-0 md:group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 font-hud text-[10px] uppercase bg-[#0A0A0A]/85 border border-[rgba(242,239,233,0.16)] px-2.5 py-1 text-[#C8A15A]">
                {frame.catalogId}
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="font-hud text-[10px] uppercase text-[#969C9E]">
                  {frame.category}
                </span>
                <p className="font-cabinet text-sm text-[#F2EFE9] mt-0.5 line-clamp-1">
                  {frame.alt}
                </p>
              </div>
            </button>
          ))}
        </div>
      </main>

      <CentenaryFooter />

      {/* Obsidian Lightbox */}
      <AnimatePresence>
        {activeFrame && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[90] bg-[#0A0A0A]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          >
            <div
              className="flex items-center justify-between border-b border-[rgba(242,239,233,0.14)] pb-4 font-hud text-[11px] uppercase"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-[#C8A15A]">
                {activeFrame.catalogId} / {activeFrame.category}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex items-center gap-2 border border-[rgba(242,239,233,0.28)] px-3 py-1.5 text-[#F2EFE9] hover:border-[#C8A15A] cursor-pointer"
              >
                <span>[ ESC ]</span>
                <X weight="light" className="h-4 w-4" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center py-6 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={activeFrame.id}
                src={activeFrame.src}
                alt={activeFrame.alt}
                initial={{ opacity: 0.4, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[74vh] max-w-full object-contain border border-[rgba(242,239,233,0.16)]"
              />
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(242,239,233,0.14)] pt-4"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-cabinet text-sm sm:text-base text-[#F2EFE9]">
                {activeFrame.alt}
              </p>

              <div className="flex items-center gap-3 font-hud text-xs uppercase">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + filtered.length) % filtered.length
                    )
                  }
                  aria-label="Previous plate"
                  className="border border-[rgba(242,239,233,0.28)] p-2.5 text-[#F2EFE9] hover:border-[#C8A15A] cursor-pointer"
                >
                  <ArrowLeft weight="light" className="h-4 w-4" />
                </button>
                <span className="text-[#969C9E]">
                  {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(filtered.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % filtered.length)
                  }
                  aria-label="Next plate"
                  className="border border-[rgba(242,239,233,0.28)] p-2.5 text-[#F2EFE9] hover:border-[#C8A15A] cursor-pointer"
                >
                  <ArrowRight weight="light" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
