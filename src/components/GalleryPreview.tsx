"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { GALLERY_IMAGES } from "@/data/regatta";

const FEATURED_INDICES = [0, 2, 4, 7, 10, 18];

export default function GalleryPreview() {
  const [selectedSrc, setSelectedSrc] = useState<string | null>(null);
  const featured = FEATURED_INDICES.map((i) => GALLERY_IMAGES[i]).filter(Boolean);

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#F4F3EF] text-[#0A0A0A]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 border-b border-black/15 pb-8">
          <div className="space-y-2">
            <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#FF4D00]">
              Chapter 04 · Visual Archive
            </span>
            <h2 className="font-display text-5xl sm:text-6xl font-normal text-[#0A0A0A]">
              Moments on the <span className="italic text-[#B8863B]">Mula</span>
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-xs font-medium uppercase tracking-wider text-[#F4F3EF] hover:bg-[#FF4D00] transition-colors self-start sm:self-auto"
          >
            Full Exhibition ({GALLERY_IMAGES.length})
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Exhibition Frame Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {featured.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setSelectedSrc(img.src)}
              className={`group relative overflow-hidden rounded-2xl bg-white p-1.5 border border-black/12 shadow-sm hover:shadow-xl transition-all text-left cursor-pointer ${
                idx === 0 || idx === 3
                  ? "md:row-span-2 min-h-[260px] md:min-h-[420px]"
                  : "min-h-[190px]"
              }`}
            >
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF4D00]">
                    {img.category}
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-white line-clamp-1 mt-0.5">
                    {img.alt}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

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
    </section>
  );
}
