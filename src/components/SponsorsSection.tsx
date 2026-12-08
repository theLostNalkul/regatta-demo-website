"use client";

import { SPONSOR_TIERS, REGATTA_CONFIG } from "@/data/regatta";

export default function SponsorsSection() {
  return (
    <section
      id="sponsors"
      className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#F4F3EF] text-[#0A0A0A] hairline-t"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-2">
            <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#FF4D00]">
              Chapter 06 · Collaborators
            </span>
            <h2 className="font-display text-5xl sm:text-6xl font-normal text-[#0A0A0A]">
              Partners in <span className="italic text-[#B8863B]">Heritage</span>
            </h2>
          </div>

          <p className="max-w-md text-sm text-[#0A0A0A]/65 leading-relaxed">
            Supported by organizations and media partners enabling COEP Regatta&apos;s journey
            toward its 99th edition.
          </p>
        </div>

        {/* Hairline Tier Rows */}
        <div className="border-t border-black/15 divide-y divide-black/15">
          {SPONSOR_TIERS.map((group) => (
            <div
              key={group.tier}
              className="py-8 grid lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-3">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#0A0A0A]/70">
                  {group.tier}
                </h3>
              </div>

              <div className="lg:col-span-9 flex flex-wrap items-center gap-3 sm:gap-4">
                {group.logos.map((logo) => (
                  <div
                    key={logo.src}
                    className="rounded-xl bg-white p-3 border border-black/10 flex items-center justify-center h-16 w-28 sm:h-20 sm:w-36 hover:border-[#FF4D00]/60 transition-colors"
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Collaboration Bar */}
        <div className="mt-10 rounded-3xl bg-[#0A0A0A] text-[#F4F3EF] p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#FF4D00]">
              Media &amp; Sponsorships
            </p>
            <p className="font-display text-2xl sm:text-3xl mt-1">
              Collaborate with the 99th Edition · {REGATTA_CONFIG.contact.mediaContactName}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={REGATTA_CONFIG.contact.mediaContactTel}
              className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-mono-tech uppercase tracking-wider text-white hover:border-white transition-colors"
            >
              {REGATTA_CONFIG.contact.mediaContactPhone}
            </a>
            <a
              href={`mailto:${REGATTA_CONFIG.contact.email}`}
              className="rounded-full bg-[#FF4D00] px-5 py-2.5 text-xs font-mono-tech uppercase tracking-wider text-white hover:bg-[#e04300] transition-colors"
            >
              {REGATTA_CONFIG.contact.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
