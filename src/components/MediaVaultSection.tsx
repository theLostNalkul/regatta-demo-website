"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, FilmStrip, X } from "@phosphor-icons/react";
import { useRegattaMotion } from "@/components/MotionProvider";
import { GALLERY_IMAGES, GalleryFrame } from "@/data/regatta";

const FILTERS = [
  "All",
  "Highlights",
  "Night Show",
  "Mashaal",
  "Kayak Ballet",
  "Shell Games",
  "Punts",
  "Crowd",
] as const;

export default function MediaVaultSection() {
  const { playTick } = useRegattaMotion();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleFrames = useMemo(() => {
    const base =
      filter === "All"
        ? GALLERY_IMAGES
        : GALLERY_IMAGES.filter((item) => item.category === filter);
    return base.slice(0, 12);
  }, [filter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleFrames.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleFrames.length) % visibleFrames.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, visibleFrames.length]);

  const activeFrame: GalleryFrame | null =
    lightboxIndex !== null ? visibleFrames[lightboxIndex] ?? null : null;

  return (
    <section
      id="archive"
      className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#0A0A0A] text-[#F2EFE9] border-b border-[rgba(242,239,233,0.12)]"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[rgba(242,239,233,0.12)] pb-10 mb-8">
          <div>
            <p className="font-hud type-hud uppercase text-[#C8A15A]">
              CHAPTER 05 / ARCHIVAL MEDIA VAULT
            </p>
            <h2 className="font-clash type-h2 font-bold uppercase text-[#F2EFE9] mt-2">
              Contact{" "}
              <span className="font-editorial italic font-normal text-[#C8A15A] lowercase">
                sheet
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/gallery"
              onClick={() => playTick(740)}
              className="inline-flex items-center gap-2 border border-[rgba(242,239,233,0.28)] px-4 py-2.5 font-hud text-[11px] uppercase text-[#F2EFE9] hover:border-[#C8A15A] hover:text-[#C8A15A] transition-colors"
            >
              <span>OPEN FULL ARCHIVE ({GALLERY_IMAGES.length})</span>
              <ArrowRight weight="light" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Hairline Underline Filter Tabs */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-b border-[rgba(242,239,233,0.12)] pb-4 mb-10">
          {FILTERS.map((cat) => {
            const isActive = cat === filter;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playTick(680);
                  setFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`relative py-1.5 font-hud text-[11px] uppercase transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#F2EFE9]"
                    : "text-[#969C9E] hover:text-[#F2EFE9]"
                }`}
              >
                <span>{cat}</span>
                {isActive && (
                  <motion.span
                    layoutId="archive-filter-underline"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C8A15A]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Museum Contact Sheet (0px Sharp Photographic Edges) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {visibleFrames.map((frame, idx) => {
            const spanClass =
              idx % 5 === 0
                ? "lg:col-span-6 aspect-[16/10]"
                : idx % 5 === 1
                ? "lg:col-span-6 aspect-[16/10]"
                : idx % 5 === 2
                ? "lg:col-span-4 aspect-[4/5]"
                : idx % 5 === 3
                ? "lg:col-span-4 aspect-[4/5]"
                : "lg:col-span-4 aspect-[4/5]";

            return (
              <button
                key={frame.id}
                type="button"
                data-cursor="VIEW"
                onClick={() => {
                  playTick(760);
                  setLightboxIndex(idx);
                }}
                className={`group relative overflow-hidden border border-[rgba(242,239,233,0.14)] bg-[#131618] text-left cursor-pointer ${spanClass}`}
              >
                <img
                  src={frame.src}
                  alt={frame.alt}
                  loading="lazy"
                  className="h-full w-full object-cover md:grayscale-[30%] md:group-hover:grayscale-0 md:group-hover:scale-105 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 font-hud text-[10px] uppercase bg-[#0A0A0A]/80 border border-[rgba(242,239,233,0.16)] px-2.5 py-1 text-[#C8A15A]">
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
            );
          })}
        </div>

        {/* Dedicated Official Video Reel Plate */}
        <div className="mt-10 border border-[rgba(242,239,233,0.14)] bg-[#131618] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C8A15A]/50 bg-[#0A0A0A] text-[#C8A15A]">
              <FilmStrip weight="thin" className="h-6 w-6" />
            </div>
            <div>
              <p className="font-hud text-[10px] uppercase text-[#C8A15A]">
                MOVING IMAGE ARCHIVE · MULA RIVER REEL
              </p>
              <h3 className="font-clash text-xl sm:text-2xl font-semibold uppercase text-[#F2EFE9] mt-1">
                Official Highlight Aftermovie Slot
              </h3>
              <p className="font-hud text-[11px] text-[#969C9E] mt-1">
                [ASSET: 99th-aftermovie-reel.mp4 — from regatta.coepboatclub.com]
              </p>
            </div>
          </div>

          <Link
            href="/gallery"
            className="font-hud text-[11px] uppercase border border-[rgba(242,239,233,0.28)] px-4 py-2.5 text-[#F2EFE9] hover:border-[#C8A15A] hover:text-[#C8A15A] transition-colors shrink-0"
          >
            BROWSE ALL {GALLERY_IMAGES.length} PLATES →
          </Link>
        </div>
      </div>

      {/* Obsidian Lightbox Viewer */}
      <AnimatePresence>
        {activeFrame && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[90] bg-[#0A0A0A]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between border-b border-[rgba(242,239,233,0.14)] pb-4 font-hud text-[11px] uppercase text-[#F2EFE9]"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-[#C8A15A]">
                {activeFrame.catalogId} / {activeFrame.category}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex items-center gap-2 border border-[rgba(242,239,233,0.28)] px-3 py-1.5 hover:border-[#C8A15A] cursor-pointer"
              >
                <span>[ ESC ]</span>
                <X weight="light" className="h-4 w-4" />
              </button>
            </div>

            {/* Image Stage */}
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
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[74vh] max-w-full object-contain border border-[rgba(242,239,233,0.16)]"
              />
            </div>

            {/* Bottom Controls */}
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
                  onClick={() => {
                    playTick(640);
                    setLightboxIndex(
                      (lightboxIndex - 1 + visibleFrames.length) % visibleFrames.length
                    );
                  }}
                  aria-label="Previous plate"
                  className="border border-[rgba(242,239,233,0.28)] p-2.5 text-[#F2EFE9] hover:border-[#C8A15A] cursor-pointer"
                >
                  <ArrowLeft weight="light" className="h-4 w-4" />
                </button>
                <span className="text-[#969C9E]">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(visibleFrames.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playTick(720);
                    setLightboxIndex((lightboxIndex + 1) % visibleFrames.length);
                  }}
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
    </section>
  );
}
