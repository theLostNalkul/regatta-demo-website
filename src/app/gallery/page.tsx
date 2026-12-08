"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GALLERY_IMAGES } from "@/data/regatta";

const CATEGORIES = [
  "All",
  "Highlights",
  "Night Show",
  "Mashaal",
  "Kayak Ballet",
  "Shell Games",
  "Punts",
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSrc, setSelectedSrc] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-[#F4F3EF] text-[#0A0A0A] paper-grain">
      <Navbar />

      <main className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="space-y-6 mb-12 border-b border-black/15 pb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[#0A0A0A]/70 hover:text-[#FF4D00] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Exhibition
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#FF4D00]">
                Archive · COEP Boat Club
              </span>
              <h1 className="font-display text-5xl sm:text-7xl font-normal text-[#0A0A0A] mt-2">
                Regatta <span className="italic text-[#B8863B]">Gallery</span>
              </h1>
            </div>
            <p className="text-sm sm:text-base text-[#0A0A0A]/65 max-w-md leading-relaxed">
              Curated frames from the Mula River—capturing daylight precision, twilight
              formations, and the nocturnal Mashaal glow.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {CATEGORIES.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-mono-tech uppercase tracking-wider transition-all border cursor-pointer ${
                    isActive
                      ? "bg-[#0A0A0A] text-[#F4F3EF] border-[#0A0A0A]"
                      : "bg-white/70 text-[#0A0A0A]/75 border-black/12 hover:border-[#FF4D00]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry Exhibition Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filtered.map((img) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setSelectedSrc(img.src)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-white p-1.5 border border-black/12 break-inside-avoid text-left shadow-sm hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF4D00]">
                    {img.category}
                  </span>
                  <p className="text-xs font-medium text-white mt-0.5">{img.alt}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>

      <Footer />

      {/* Lightbox */}
      {selectedSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/92 p-4 backdrop-blur-sm"
          onClick={() => setSelectedSrc(null)}
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setSelectedSrc(null)}
            className="absolute top-6 right-6 rounded-full bg-white/15 p-2.5 text-white hover:bg-[#FF4D00] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={selectedSrc}
            alt="Gallery preview"
            className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
