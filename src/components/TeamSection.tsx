"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Mail, User } from "lucide-react";
import { TEAM_MEMBERS, TeamMember } from "@/data/regatta";

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function ImmersiveMemberCard({
  member,
  index,
}: {
  member: TeamMember;
  index: number;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics so the card dips softly toward the cursor and settles back
  const springConfig = { stiffness: 260, damping: 20, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const hasLinks = Boolean(member.email || member.instagram || member.linkedin);

  return (
    <div style={{ perspective: 950 }} className="w-full">
      <motion.article
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, delay: Math.min(index * 0.03, 0.2) }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ y: -8, scale: 1.02 }}
        className="relative group rounded-2xl sm:rounded-[28px] bg-[#F4F3EF] border border-black/10 p-2.5 sm:p-3.5 flex flex-col justify-between shadow-[0_8px_24px_rgba(10,10,10,0.06)] hover:shadow-[0_24px_48px_rgba(10,10,10,0.16)] hover:border-[#FF4D00]/35 transition-shadow duration-300 will-change-transform"
      >
        {/* Subtle cursor-following spotlight sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-[28px] transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(240px circle at ${glowPos.x}% ${glowPos.y}%, rgba(255, 77, 0, 0.11), rgba(184, 134, 59, 0.06) 45%, transparent 75%)`,
          }}
        />

        <div className="relative z-10">
          {/* Soft Portrait Frame */}
          <div className="relative aspect-square sm:aspect-[4/5] w-full overflow-hidden rounded-xl sm:rounded-[20px] bg-[#EAE7DF] border border-black/6">
            {member.image ? (
              <img
                src={member.image}
                alt={`${member.name} — ${member.department}`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center gap-2 text-[#0A0A0A]/45 bg-gradient-to-b from-[#EAE7DF] to-[#DFDBD0] p-3 sm:p-4 text-center">
                <div className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-black/12 bg-[#F4F3EF] text-[#0A0A0A]/70 shadow-inner">
                  {member.isPlaceholderImage ? (
                    <User className="h-5 w-5 sm:h-6 sm:w-6 stroke-[1.5]" />
                  ) : (
                    <span className="font-display text-lg sm:text-2xl font-semibold">
                      {getInitials(member.name)}
                    </span>
                  )}
                </div>
                {member.isPlaceholderImage && (
                  <span className="font-mono-tech text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#0A0A0A]/50">
                    Photo Placeholder
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Full Untruncated Post & Name */}
          <div className="pt-2.5 sm:pt-4 px-1 sm:px-1.5 space-y-0.5 sm:space-y-1">
            <p className="font-mono-tech text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#FF4D00] leading-snug">
              {member.department}
            </p>
            <h3 className="font-display text-lg sm:text-2xl font-semibold text-[#0A0A0A] leading-tight">
              {member.name}
            </h3>
          </div>
        </div>

        {/* Embedded Social / Contact Icons */}
        <div className="relative z-10 pt-2.5 sm:pt-3.5 px-1 sm:px-1.5 pb-0.5 sm:pb-1 flex items-center gap-1.5 sm:gap-2">
          {member.email && (
            <a
              href={member.email}
              aria-label={`Email ${member.name}`}
              title={`Email ${member.name}`}
              className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-black/15 bg-white/70 text-[#0A0A0A]/75 hover:bg-[#0A0A0A] hover:text-[#F4F3EF] hover:border-[#0A0A0A] transition-colors"
            >
              <Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </a>
          )}
          {member.instagram && (
            <a
              href={member.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on Instagram`}
              title={`${member.name} on Instagram`}
              className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-black/15 bg-white/70 text-[#0A0A0A]/75 hover:bg-[#FF4D00] hover:text-white hover:border-[#FF4D00] transition-colors"
            >
              <InstagramIcon />
            </a>
          )}
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on LinkedIn`}
              title={`${member.name} on LinkedIn`}
              className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-black/15 bg-white/70 text-[#0A0A0A]/75 hover:bg-[#0A0A0A] hover:text-[#F4F3EF] hover:border-[#0A0A0A] transition-colors"
            >
              <LinkedInIcon />
            </a>
          )}
          {!hasLinks && (
            <div
              className="flex items-center gap-1.5 sm:gap-2 opacity-30"
              aria-label="Contact links pending"
            >
              <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A]">
                <Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </span>
              <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A]">
                <InstagramIcon />
              </span>
              <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A]">
                <LinkedInIcon />
              </span>
            </div>
          )}
        </div>
      </motion.article>
    </div>
  );
}

export default function TeamSection() {
  const departmentGroups = useMemo(() => {
    const groups: { department: string; members: TeamMember[] }[] = [];
    for (const member of TEAM_MEMBERS) {
      const last = groups[groups.length - 1];
      if (last && last.department.toLowerCase() === member.department.toLowerCase()) {
        last.members.push(member);
      } else {
        groups.push({ department: member.department, members: [member] });
      }
    }
    return groups;
  }, []);

  return (
    <section
      id="team"
      className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#EAE7DF] text-[#0A0A0A] hairline-t"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-black/15 pb-8">
          <div className="space-y-2">
            <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#FF4D00]">
              Chapter 05 · Our Team
            </span>
            <h2 className="font-display text-5xl sm:text-6xl font-normal text-[#0A0A0A]">
              The <span className="italic text-[#B8863B]">99th Core</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#0A0A0A]/65 leading-relaxed">
            The faculty incharge, student secretary, coordinators, and portfolio leads carrying
            the legacy of COEP Boat Club into its 99th edition.
          </p>
        </div>

        {/* Original Department-by-Department Sections */}
        <div className="space-y-16">
          {departmentGroups.map((group) => (
            <div key={group.department} className="space-y-6">
              <div className="flex items-center gap-4">
                <h3 className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.2em] text-[#0A0A0A]/80">
                  {group.department}
                </h3>
                <div className="h-px flex-1 bg-black/12" />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
                {group.members.map((member, idx) => (
                  <ImmersiveMemberCard key={member.id} member={member} index={idx} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
