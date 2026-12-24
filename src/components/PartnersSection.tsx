"use client";

import { REGATTA_CONFIG, SPONSOR_TIERS } from "@/data/regatta";

export default function PartnersSection() {
  return (
    <section
      id="partners"
      className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#0A0A0A] text-[#F2EFE9] border-b border-[rgba(242,239,233,0.12)]"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[rgba(242,239,233,0.12)] pb-10 mb-12">
          <div>
            <p className="font-hud type-hud uppercase text-[#C8A15A]">
              CHAPTER 08 / PARTNERS &amp; PATRONS
            </p>
            <h2 className="font-clash type-h2 font-bold uppercase text-[#F2EFE9] mt-2">
              Allied{" "}
              <span className="font-editorial italic font-normal text-[#C8A15A] lowercase">
                in heritage
              </span>
            </h2>
          </div>

          <p className="font-cabinet text-sm sm:text-base text-[#969C9E] max-w-md">
            Institutions, corporate patrons, and media houses supporting COEP Regatta&apos;s 99th
            edition.
          </p>
        </div>

        {/* Hairline Architectural Tier Cells */}
        <div className="border-t border-[rgba(242,239,233,0.12)] divide-y divide-[rgba(242,239,233,0.12)]">
          {SPONSOR_TIERS.map((group) => (
            <div
              key={group.tier}
              className="py-10 grid lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-3">
                <span className="font-hud text-[11px] uppercase text-[#C8A15A]">
                  {group.tier}
                </span>
              </div>

              <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 border-t border-l border-[rgba(242,239,233,0.12)]">
                {group.logos.map((logo) => (
                  <div
                    key={logo.src}
                    title={logo.alt}
                    className="group h-24 sm:h-28 border-r border-b border-[rgba(242,239,233,0.12)] bg-[#131618]/50 hover:bg-[#F2EFE9] transition-colors duration-300 flex items-center justify-center p-4"
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain md:grayscale md:contrast-125 md:opacity-75 md:group-hover:grayscale-0 md:group-hover:opacity-100 transition-all duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sponsorship Inquiry Ledger */}
        <div className="mt-12 border border-[rgba(242,239,233,0.18)] bg-[#131618] p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-hud text-[10px] uppercase text-[#C8A15A]">
              PARTNERSHIPS &amp; MEDIA ACCREDITATION
            </p>
            <h3 className="font-clash text-2xl sm:text-3xl font-bold uppercase text-[#F2EFE9]">
              Collaborate with the 99th Edition · {REGATTA_CONFIG.contact.mediaContactName}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-hud text-[11px] uppercase">
            <a
              href={REGATTA_CONFIG.contact.mediaContactTel}
              className="border border-[rgba(242,239,233,0.28)] px-5 py-3 text-[#F2EFE9] hover:border-[#C8A15A] transition-colors"
            >
              {REGATTA_CONFIG.contact.mediaContactPhone}
            </a>
            <a
              href={`mailto:${REGATTA_CONFIG.contact.email}`}
              className="bg-[#D94E28] border border-[#D94E28] px-5 py-3 text-[#F2EFE9] hover:bg-[#F2EFE9] hover:text-[#0A0A0A] hover:border-[#F2EFE9] transition-colors"
            >
              {REGATTA_CONFIG.contact.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
