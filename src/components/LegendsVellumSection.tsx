"use client";

import { JALDOOT_METRICS, LEGEND_VOICES } from "@/data/regatta";

export default function LegendsVellumSection() {
  return (
    <section
      id="legends"
      className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#EAE5DA] text-[#0A0A0A] border-b border-[rgba(10,10,10,0.14)]"
    >
      <div className="max-w-[1440px] mx-auto space-y-20">
        {/* Broadsheet Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[rgba(10,10,10,0.14)] pb-10">
          <div>
            <p className="font-hud type-hud uppercase text-[#8F723B]">
              CHAPTER 06 / HALL OF EXCELLENCE · ARCHIVAL VELLUM
            </p>
            <h2 className="font-clash type-h2 font-bold uppercase text-[#0A0A0A] mt-2">
              Voices of{" "}
              <span className="font-editorial italic font-normal text-[#8F723B] lowercase">
                the Mula
              </span>
            </h2>
          </div>
          <p className="font-cabinet text-sm sm:text-base text-[#4D4A44] max-w-md">
            Generations of faculty stewards, stroke rowers, and national medalists documented in
            the COEP Boat Club chronicle.
          </p>
        </div>

        {/* Limca Book of Records Certification Broadsheet Banner */}
        <div className="grid lg:grid-cols-12 gap-6 border border-[rgba(10,10,10,0.18)] p-6 sm:p-10 bg-[#EAE5DA]">
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[rgba(10,10,10,0.14)] pb-6 lg:pb-0 lg:pr-8 flex flex-col justify-between">
            <span className="font-hud text-[10px] uppercase text-[#4D4A44]">
              NATIONAL CITATION · EST. 1928
            </span>
            <div className="font-plate text-6xl sm:text-7xl font-black text-[#0A0A0A] mt-4">
              LIMCA
            </div>
            <span className="font-hud text-[10px] uppercase text-[#8F723B] mt-2">
              BOOK OF RECORDS CERTIFIED
            </span>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between gap-4 lg:pl-4">
            <p className="font-editorial italic text-2xl sm:text-4xl text-[#0A0A0A] leading-snug">
              &ldquo;Officially recognized as the longest consecutively running college festival in
              the Republic of India — celebrated uninterruptedly on the Mula riverbanks through 99
              editions.&rdquo;
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[rgba(10,10,10,0.12)] font-hud text-[10px] uppercase text-[#4D4A44]">
              <span>HISTORICAL STEWARDSHIP: PROF. V. R. KULKARNI (1974–1981) &amp; BOAT CLUB GUILD</span>
              <span>SANGAM BASIN · PUNE</span>
            </div>
          </div>
        </div>

        {/* Voices Editorial Ledger */}
        <div className="grid md:grid-cols-3 border-t border-b border-[rgba(10,10,10,0.14)] divide-y md:divide-y-0 md:divide-x divide-[rgba(10,10,10,0.14)]">
          {LEGEND_VOICES.map((voice) => (
            <article
              key={voice.id}
              className="group py-8 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-8"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between font-hud text-[10px] uppercase text-[#4D4A44]">
                  <span>{voice.plate}</span>
                  <span className="text-[#8F723B]">{voice.era}</span>
                </div>

                <blockquote className="font-editorial italic text-2xl sm:text-[1.7rem] leading-snug text-[#0A0A0A]">
                  &ldquo;{voice.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[rgba(10,10,10,0.12)]">
                <h3 className="font-clash text-xl font-bold uppercase text-[#0A0A0A] inline-block relative after:content-[''] after:block after:h-[1px] after:w-0 group-hover:after:w-full after:bg-[#8F723B] after:transition-all after:duration-500">
                  {voice.author}
                </h3>
                <p className="font-hud text-[11px] uppercase text-[#4D4A44] mt-1">
                  {voice.title}
                </p>
                <p className="font-hud text-[10px] uppercase text-[#4D4A44]/85 mt-0.5">
                  {voice.batch}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Project Jaldoot Stewardship Strip */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-hud text-[10px] uppercase text-[#8F723B]">
                CONSERVATION &amp; SOCIAL IMPACT · PROJECT JALDOOT
              </p>
              <h3 className="font-clash text-2xl sm:text-3xl font-bold uppercase text-[#0A0A0A] mt-1">
                Our Pledge to the Mula River
              </h3>
            </div>
            <p className="font-cabinet text-sm text-[#4D4A44] max-w-md">
              Year-round environmental stewardship, water hyacinth clearing, riverbank afforestation,
              and adaptive para-rowing clinics.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[rgba(10,10,10,0.16)] divide-y sm:divide-y-0 sm:divide-x divide-[rgba(10,10,10,0.14)]">
            {JALDOOT_METRICS.map((m) => (
              <div key={m.label} className="p-6 flex flex-col justify-between">
                <div className="font-plate text-4xl sm:text-5xl font-black text-[#0A0A0A]">
                  {m.value}
                </div>
                <div className="mt-4">
                  <div className="font-hud text-[11px] uppercase text-[#0A0A0A]">
                    {m.label}
                  </div>
                  <div className="font-cabinet text-xs text-[#4D4A44] mt-0.5">
                    {m.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
