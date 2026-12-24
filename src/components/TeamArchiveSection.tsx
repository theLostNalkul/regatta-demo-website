"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, EnvelopeSimple } from "@phosphor-icons/react";
import { useRegattaMotion } from "@/components/MotionProvider";
import { TEAM_MEMBERS } from "@/data/regatta";

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

function InstagramMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-3.5 w-3.5" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="4" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function TeamArchiveSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const { playTick } = useRegattaMotion();
  const [activeGroup, setActiveGroup] = useState("All");

  const groups = useMemo(() => {
    const unique = Array.from(new Set(TEAM_MEMBERS.map((m) => m.departmentGroup)));
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    if (activeGroup === "All") return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter((m) => m.departmentGroup === activeGroup);
  }, [activeGroup]);

  return (
    <section
      id="team"
      className={`relative px-4 sm:px-8 bg-[#0A0A0A] text-[#F2EFE9] border-b border-[rgba(242,239,233,0.12)] ${
        standalone ? "pt-32 pb-28 min-h-screen" : "py-24 sm:py-32"
      }`}
    >
      <div className="max-w-[1440px] mx-auto">
        {standalone && (
          <div className="mb-8">
            <Link
              href="/"
              onClick={() => playTick(660)}
              className="inline-flex items-center gap-2 font-hud text-[11px] uppercase text-[#969C9E] hover:text-[#C8A15A] transition-colors"
            >
              <ArrowLeft weight="light" className="h-3.5 w-3.5" />
              <span>RETURN TO RIVER JOURNEY</span>
            </Link>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[rgba(242,239,233,0.12)] pb-10 mb-8">
          <div>
            <p className="font-hud type-hud uppercase text-[#C8A15A]">
              CHAPTER 07 / ORGANIZING COMMITTEE
            </p>
            <h2 className="font-clash type-h2 font-bold uppercase text-[#F2EFE9] mt-2">
              The 99th{" "}
              <span className="font-editorial italic font-normal text-[#C8A15A] lowercase">
                core committee
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <p className="font-cabinet text-sm sm:text-base text-[#969C9E] max-w-md lg:text-right">
              Faculty incharge, student secretary, chief coordinator, and portfolio heads steering
              COEP Boat Club into its 99th Regatta.
            </p>
            {!standalone && (
              <Link
                href="/team"
                onClick={() => playTick(740)}
                className="inline-flex items-center gap-2 font-hud text-[11px] uppercase text-[#C8A15A] hover:text-[#F2EFE9] transition-colors"
              >
                <span>OPEN DEDICATED TEAM TAB</span>
                <ArrowUpRight weight="light" className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Portfolio Wing Filter Tabs with Sliding Brass Underline */}
        <div
          role="tablist"
          aria-label="Committee portfolio filters"
          className="flex flex-wrap items-center gap-x-5 gap-y-2.5 border-b border-[rgba(242,239,233,0.12)] pb-4 mb-10"
        >
          {groups.map((grp) => {
            const isActive = grp === activeGroup;
            return (
              <button
                key={grp}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  playTick(700);
                  setActiveGroup(grp);
                }}
                className={`relative py-1.5 font-hud text-[11px] uppercase transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#F2EFE9]"
                    : "text-[#969C9E] hover:text-[#F2EFE9]"
                }`}
              >
                <span>{grp}</span>
                {isActive && (
                  <motion.span
                    layoutId={standalone ? "team-tab-underline-page" : "team-tab-underline-home"}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C8A15A]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Hairline Grid Cells */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-t border-l border-[rgba(242,239,233,0.12)]">
          {filtered.map((member, idx) => (
            <article
              key={member.id}
              className="group border-r border-b border-[rgba(242,239,233,0.12)] bg-[#0A0A0A] hover:bg-[#131618] transition-colors p-4 sm:p-5 flex flex-col justify-between"
            >
              <div>
                {/* Razor-Sharp 0px Portrait Frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[rgba(242,239,233,0.12)] bg-[#131618]">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.department}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top md:grayscale md:group-hover:grayscale-0 md:group-hover:scale-[1.03] transition-all duration-700 ease-out"
                    />
                  ) : (
                    <div className="h-full w-full flex flex-col items-center justify-center p-4 text-center bg-[#131618]">
                      <span className="font-plate text-5xl sm:text-6xl font-black text-stroke-brass">
                        {getInitials(member.name)}
                      </span>
                      <span className="font-hud text-[9px] uppercase text-[#969C9E] mt-2">
                        {member.isPlaceholderImage ? "[ASSET: PORTRAIT PENDING]" : "COEP BOAT CLUB"}
                      </span>
                    </div>
                  )}

                  <span className="absolute top-2.5 left-2.5 font-hud text-[9px] uppercase bg-[#0A0A0A]/85 border border-[rgba(242,239,233,0.16)] px-2 py-0.5 text-[#969C9E]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Role & Name */}
                <div className="pt-4 space-y-1">
                  <p className="font-hud text-[10px] uppercase text-[#C8A15A]">
                    {member.department}
                  </p>
                  <h3 className="font-clash text-lg sm:text-xl font-semibold uppercase text-[#F2EFE9] leading-tight">
                    {member.name}
                  </h3>
                </div>
              </div>

              {/* Verified Contact & Social Links */}
              <div className="pt-4 mt-4 border-t border-[rgba(242,239,233,0.08)] flex items-center gap-2">
                {member.email && (
                  <a
                    href={member.email}
                    aria-label={`Email ${member.name}`}
                    className="flex h-7 w-7 items-center justify-center border border-[rgba(242,239,233,0.16)] text-[#969C9E] hover:border-[#C8A15A] hover:text-[#F2EFE9] transition-colors"
                  >
                    <EnvelopeSimple weight="light" className="h-3.5 w-3.5" />
                  </a>
                )}
                {member.instagram && (
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on Instagram`}
                    className="flex h-7 w-7 items-center justify-center border border-[rgba(242,239,233,0.16)] text-[#969C9E] hover:border-[#D94E28] hover:text-[#F2EFE9] transition-colors"
                  >
                    <InstagramMark />
                  </a>
                )}
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="flex h-7 w-7 items-center justify-center border border-[rgba(242,239,233,0.16)] text-[#969C9E] hover:border-[#C8A15A] hover:text-[#F2EFE9] transition-colors"
                  >
                    <LinkedInMark />
                  </a>
                )}
                {!member.email && !member.instagram && !member.linkedin && (
                  <span className="font-hud text-[9px] uppercase text-[#969C9E]/60">
                    COMMITTEE ROSTER
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
