"use client";

import { useState } from "react";
import { ArrowUpRight, Compass, MapPin } from "@phosphor-icons/react";
import { useRegattaMotion } from "@/components/MotionProvider";
import {
  INAUGURATION_TIMELINE,
  RACE_DAY_SCHEDULE,
  REGATTA_CONFIG,
  RIVER_LANDMARKS,
} from "@/data/regatta";

type GuideTab = "schedule" | "inauguration" | "contact";

export default function VenueGuideSection() {
  const { playTick } = useRegattaMotion();
  const [selectedLandmarkId, setSelectedLandmarkId] = useState(RIVER_LANDMARKS[0].id);
  const [activeTab, setActiveTab] = useState<GuideTab>("schedule");

  const activeLandmark =
    RIVER_LANDMARKS.find((l) => l.id === selectedLandmarkId) ?? RIVER_LANDMARKS[0];

  return (
    <section
      id="visit"
      className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#0D1B22] text-[#F2EFE9] border-b border-[rgba(242,239,233,0.12)]"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[rgba(242,239,233,0.12)] pb-10 mb-12">
          <div>
            <p className="font-hud type-hud uppercase text-[#C8A15A]">
              CHAPTER 09 / MULA RIVER VENUE &amp; SCHEDULE
            </p>
            <h2 className="font-clash type-h2 font-bold uppercase text-[#F2EFE9] mt-2">
              The 500m{" "}
              <span className="font-editorial italic font-normal text-[#C8A15A] lowercase">
                river course
              </span>
            </h2>
          </div>

          <a
            href={REGATTA_CONFIG.inauguration.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[rgba(242,239,233,0.28)] bg-[#0A0A0A]/75 px-5 py-3 font-hud text-[11px] uppercase text-[#F2EFE9] hover:border-[#C8A15A] hover:text-[#C8A15A] transition-colors self-start lg:self-auto"
          >
            <Compass weight="light" className="h-4 w-4 text-[#C8A15A]" />
            <span>DIRECTIONS TO BOAT CLUB</span>
            <ArrowUpRight weight="light" className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Two-Column Command Sheet */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Stylized Dark-Mode River Course Diagram */}
          <div className="lg:col-span-6 space-y-5">
            <div className="border border-[rgba(242,239,233,0.18)] bg-[#0A0A0A]">
              {/* Map Header Telemetry */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(242,239,233,0.12)] px-4 py-3 font-hud text-[10px] uppercase text-[#969C9E]">
                <span>COEP BOAT CLUB AQUATIC GRID · {REGATTA_CONFIG.coordinates}</span>
                <span className="text-[#C8A15A]">SANGAM BASIN, PUNE</span>
              </div>

              {/* Interactive SVG Course Map */}
              <div className="relative h-[340px] sm:h-[380px] w-full overflow-hidden bg-[radial-gradient(ellipse_at_center,#0D1B22_0%,#0A0A0A_85%)]">
                {/* Architectural Grid Lines */}
                <svg
                  viewBox="0 0 100 70"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full pointer-events-none"
                  aria-hidden="true"
                >
                  {/* Mula River Band */}
                  <path
                    d="M 0 38 Q 30 34, 52 40 T 100 37 L 100 58 Q 68 62, 46 57 T 0 58 Z"
                    fill="rgba(200, 161, 90, 0.05)"
                    stroke="rgba(242, 239, 233, 0.14)"
                    strokeWidth="0.25"
                  />
                  {/* 500m Sprint Axis */}
                  <line
                    x1="14"
                    y1="50"
                    x2="72"
                    y2="50"
                    stroke="rgba(200, 161, 90, 0.45)"
                    strokeWidth="0.3"
                    strokeDasharray="1.2 1.2"
                  />
                  <line x1="14" y1="42" x2="14" y2="58" stroke="rgba(242,239,233,0.3)" strokeWidth="0.3" />
                  <line x1="72" y1="42" x2="72" y2="58" stroke="rgba(242,239,233,0.3)" strokeWidth="0.3" />
                </svg>

                {/* Clickable Landmark Pins */}
                {RIVER_LANDMARKS.map((lm) => {
                  const isSelected = lm.id === activeLandmark.id;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => {
                        playTick(760);
                        setSelectedLandmarkId(lm.id);
                      }}
                      style={{ left: `${lm.x}%`, top: `${lm.y}%` }}
                      aria-label={lm.name}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2 py-1 border font-hud text-[9px] uppercase transition-all cursor-pointer ${
                        isSelected
                          ? "z-20 bg-[#C8A15A] text-[#0A0A0A] border-[#C8A15A]"
                          : "z-10 bg-[#0A0A0A]/85 text-[#F2EFE9] border-[rgba(242,239,233,0.28)] hover:border-[#C8A15A]"
                      }`}
                    >
                      <MapPin weight="light" className="h-3 w-3" />
                      <span className="hidden sm:inline">{lm.code}</span>
                    </button>
                  );
                })}

                <div className="absolute bottom-3 left-4 font-hud text-[9px] uppercase text-[#969C9E]">
                  START (500M) → FINISH TOWER
                </div>
              </div>

              {/* Selected Landmark Details */}
              <div className="border-t border-[rgba(242,239,233,0.12)] p-5 space-y-3 bg-[#131618]">
                <div className="flex items-center justify-between font-hud text-[10px] uppercase">
                  <span className="text-[#C8A15A]">
                    {activeLandmark.code} · {activeLandmark.category}
                  </span>
                  <span className="text-[#969C9E]">SELECT PIN TO INSPECT</span>
                </div>
                <h3 className="font-clash text-xl sm:text-2xl font-bold uppercase text-[#F2EFE9]">
                  {activeLandmark.name}
                </h3>
                <p className="font-cabinet text-sm text-[#969C9E]">
                  {activeLandmark.description}
                </p>
                <p className="font-hud text-[10px] uppercase text-[#F2EFE9]/85 border-l border-[#C8A15A] pl-3">
                  ACCESS: {activeLandmark.accessInfo}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {activeLandmark.amenities.map((a) => (
                    <span
                      key={a}
                      className="font-hud text-[9px] uppercase border border-[rgba(242,239,233,0.14)] px-2.5 py-1 text-[#969C9E]"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Gate & Parking Strip */}
            <div className="border border-[rgba(242,239,233,0.14)] bg-[#0A0A0A] p-4 font-hud text-[11px] text-[#969C9E] space-y-1">
              <div className="text-[#F2EFE9] uppercase">VISITOR PROTOCOL</div>
              <p>
                Spectator entry via Boat Club Gate (Wellesley Road / Sangam Bridge). Two-wheeler
                and four-wheeler parking at COEP Main Ground.
              </p>
            </div>
          </div>

          {/* Right Column: Schedule, Inauguration & Official Contacts Ledger */}
          <div className="lg:col-span-6 border border-[rgba(242,239,233,0.18)] bg-[#0A0A0A]">
            {/* Tab Header */}
            <div className="grid grid-cols-3 border-b border-[rgba(242,239,233,0.14)] font-hud text-[10px] sm:text-[11px] uppercase">
              {(
                [
                  { id: "schedule", label: "RACE SCHEDULE" },
                  { id: "inauguration", label: "INAUGURATION" },
                  { id: "contact", label: "OFFICIAL DESK" },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      playTick(720);
                      setActiveTab(tab.id);
                    }}
                    className={`py-4 px-3 border-r last:border-r-0 border-[rgba(242,239,233,0.14)] transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#F2EFE9] text-[#0A0A0A]"
                        : "bg-transparent text-[#969C9E] hover:text-[#F2EFE9]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab === "schedule" && (
              <div className="divide-y divide-[rgba(242,239,233,0.1)] max-h-[560px] overflow-y-auto">
                <div className="px-5 py-3 bg-[#131618] flex items-center justify-between font-hud text-[10px] uppercase text-[#C8A15A]">
                  <span>99TH REGATTA SHOWCASE · {REGATTA_CONFIG.mainShowcase.dayLabel}</span>
                  <span>09:00 — 21:30 IST</span>
                </div>
                {RACE_DAY_SCHEDULE.map((slot) => (
                  <div
                    key={slot.id}
                    className="p-5 grid sm:grid-cols-12 gap-3 items-start hover:bg-[#131618]/70 transition-colors"
                  >
                    <div className="sm:col-span-3 font-hud text-xs text-[#C8A15A]">
                      <div>{slot.time}</div>
                      <div className="text-[9px] uppercase text-[#969C9E] mt-0.5">
                        {slot.period}
                      </div>
                    </div>
                    <div className="sm:col-span-9 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-clash text-lg font-semibold uppercase text-[#F2EFE9]">
                          {slot.title}
                        </h4>
                        <span className="font-hud text-[9px] uppercase border border-[rgba(242,239,233,0.16)] px-2 py-0.5 text-[#969C9E]">
                          {slot.venue}
                        </span>
                      </div>
                      <p className="font-cabinet text-xs sm:text-sm text-[#969C9E]">
                        {slot.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "inauguration" && (
              <div className="divide-y divide-[rgba(242,239,233,0.1)]">
                <div className="px-5 py-3 bg-[#131618] flex items-center justify-between font-hud text-[10px] uppercase text-[#C8A15A]">
                  <span>SEASON OPENING · {REGATTA_CONFIG.inauguration.dateDisplay}</span>
                  <span>{REGATTA_CONFIG.inauguration.timeDisplay}</span>
                </div>
                {INAUGURATION_TIMELINE.map((step, i) => (
                  <div key={step.title} className="p-5 grid sm:grid-cols-12 gap-3 items-start">
                    <div className="sm:col-span-3 font-hud text-xs text-[#C8A15A]">
                      <div>{step.time}</div>
                      <div className="text-[9px] uppercase text-[#969C9E] mt-0.5">
                        0{i + 1} · {step.tag}
                      </div>
                    </div>
                    <div className="sm:col-span-9 space-y-1">
                      <h4 className="font-clash text-lg font-semibold uppercase text-[#F2EFE9]">
                        {step.title}
                      </h4>
                      <p className="font-cabinet text-sm text-[#969C9E]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "contact" && (
              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-1 border-b border-[rgba(242,239,233,0.12)] pb-5">
                  <span className="font-hud text-[10px] uppercase text-[#C8A15A]">
                    VENUE ADDRESS
                  </span>
                  <p className="font-cabinet text-base text-[#F2EFE9]">
                    {REGATTA_CONFIG.inauguration.address}
                  </p>
                </div>

                <div className="space-y-1 border-b border-[rgba(242,239,233,0.12)] pb-5">
                  <span className="font-hud text-[10px] uppercase text-[#C8A15A]">
                    OFFICIAL EMAIL
                  </span>
                  <p>
                    <a
                      href={`mailto:${REGATTA_CONFIG.contact.email}`}
                      className="font-hud text-sm text-[#F2EFE9] hairline-link"
                    >
                      {REGATTA_CONFIG.contact.email}
                    </a>
                  </p>
                </div>

                <div className="space-y-1 border-b border-[rgba(242,239,233,0.12)] pb-5">
                  <span className="font-hud text-[10px] uppercase text-[#C8A15A]">
                    MEDIA &amp; HELPDESK
                  </span>
                  <p className="font-cabinet text-base text-[#F2EFE9]">
                    {REGATTA_CONFIG.contact.mediaContactName}
                  </p>
                  <p>
                    <a
                      href={REGATTA_CONFIG.contact.mediaContactTel}
                      className="font-hud text-sm text-[#969C9E] hover:text-[#C8A15A] transition-colors"
                    >
                      {REGATTA_CONFIG.contact.mediaContactPhone}
                    </a>
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2 font-hud text-[10px] uppercase">
                  <a
                    href={REGATTA_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[rgba(242,239,233,0.24)] px-4 py-2.5 text-[#F2EFE9] hover:border-[#C8A15A]"
                  >
                    INSTAGRAM
                  </a>
                  <a
                    href={REGATTA_CONFIG.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[rgba(242,239,233,0.24)] px-4 py-2.5 text-[#F2EFE9] hover:border-[#C8A15A]"
                  >
                    LINKEDIN
                  </a>
                  <a
                    href={REGATTA_CONFIG.socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[rgba(242,239,233,0.24)] px-4 py-2.5 text-[#F2EFE9] hover:border-[#C8A15A]"
                  >
                    X / TWITTER
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
