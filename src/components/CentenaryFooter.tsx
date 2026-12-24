"use client";

import Link from "next/link";
import { ArrowUp } from "@phosphor-icons/react";
import { useRegattaMotion } from "@/components/MotionProvider";
import { REGATTA_CONFIG } from "@/data/regatta";

export default function CentenaryFooter() {
  const { scrollTo, playTick } = useRegattaMotion();

  return (
    <footer className="relative bg-[#0A0A0A] text-[#F2EFE9] pt-24 sm:pt-32 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Monumental Coda: 99 -> 100 */}
        <div className="text-center pb-20 sm:pb-28 border-b border-[rgba(242,239,233,0.12)] space-y-6">
          <p className="font-hud type-hud uppercase text-[#C8A15A]">
            NEXT STOP: THE CENTENARY · 1928 — 2028
          </p>

          <div className="flex items-center justify-center gap-4 sm:gap-10 select-none">
            <span className="font-plate text-[20vw] sm:text-[13vw] font-black text-[#F2EFE9] leading-none">
              99
            </span>
            <span className="font-editorial italic text-4xl sm:text-7xl text-[#D94E28]">
              →
            </span>
            <span className="font-plate text-[20vw] sm:text-[13vw] font-black text-stroke-brass leading-none">
              100
            </span>
          </div>

          <p className="font-editorial italic text-2xl sm:text-4xl text-[#F2EFE9]/85 max-w-2xl mx-auto">
            &ldquo;Ninety-nine chapters on the river. One hundredth on the horizon.&rdquo;
          </p>
        </div>

        {/* 4-Column IBM Plex Mono Ledger */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14 border-b border-[rgba(242,239,233,0.12)]">
          {/* Col 1: Brand Mark */}
          <div className="space-y-4">
            <img
              src="/logo_99.png"
              alt={REGATTA_CONFIG.brandMarkText}
              className="h-11 w-auto object-contain brightness-0 invert"
            />
            <p className="font-cabinet text-sm text-[#969C9E] max-w-xs">
              India&apos;s longest-running collegiate festival on the banks of the Mula River,
              COEP Technological University, Pune.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3 font-hud text-[11px] uppercase">
            <h3 className="text-[#969C9E]">NAVIGATION</h3>
            <ul className="space-y-2 text-[#F2EFE9]/85">
              <li>
                <Link href="/#legacy" className="hairline-link">
                  01 · Legacy
                </Link>
              </li>
              <li>
                <Link href="/#timeline" className="hairline-link">
                  02 · Century Archive
                </Link>
              </li>
              <li>
                <Link href="/#shows" className="hairline-link">
                  03 · Signature Shows
                </Link>
              </li>
              <li>
                <Link href="/#visit" className="hairline-link">
                  04 · River Course &amp; Schedule
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Archives & Team */}
          <div className="space-y-3 font-hud text-[11px] uppercase">
            <h3 className="text-[#969C9E]">ARCHIVES &amp; TEAM</h3>
            <ul className="space-y-2 text-[#F2EFE9]/85">
              <li>
                <Link href="/gallery" className="hairline-link">
                  Full Media Vault (30 Plates)
                </Link>
              </li>
              <li>
                <Link href="/team" className="hairline-link">
                  The 99th Core Committee
                </Link>
              </li>
              <li>
                <Link href="/#legends" className="hairline-link">
                  Voices &amp; Project Jaldoot
                </Link>
              </li>
              <li>
                <Link href="/#partners" className="hairline-link">
                  Partners &amp; Patrons
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Channels & Back to Top */}
          <div className="space-y-4 font-hud text-[11px] uppercase flex flex-col justify-between">
            <div className="space-y-2">
              <h3 className="text-[#969C9E]">OFFICIAL CHANNELS</h3>
              <p className="text-[#F2EFE9]">{REGATTA_CONFIG.contact.email}</p>
              <p className="text-[#969C9E]">{REGATTA_CONFIG.contact.mediaContactPhone}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={REGATTA_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#969C9E] hover:text-[#C8A15A] transition-colors"
                >
                  IG
                </a>
                <a
                  href={REGATTA_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#969C9E] hover:text-[#C8A15A] transition-colors"
                >
                  IN
                </a>
                <a
                  href={REGATTA_CONFIG.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#969C9E] hover:text-[#C8A15A] transition-colors"
                >
                  X
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                playTick(840);
                scrollTo(0);
              }}
              className="inline-flex items-center gap-2 self-start border border-[rgba(242,239,233,0.28)] px-4 py-2 text-[#F2EFE9] hover:border-[#C8A15A] hover:text-[#C8A15A] transition-colors cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <ArrowUp weight="light" className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Attribution Line */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4 font-hud text-[10px] uppercase text-[#969C9E]">
          <span>© {new Date().getFullYear()} COEP BOAT CLUB · 99TH REGATTA</span>
          <span>SHIVAJINAGAR, PUNE · {REGATTA_CONFIG.coordinates}</span>
        </div>
      </div>

      {/* Edge-to-Edge Cropped Architectural Wordmark Monolith */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden select-none leading-none pt-4 -mb-[1.2vw]"
      >
        <div className="font-clash font-bold uppercase text-center text-[18.2vw] !tracking-[0.025em] text-[#F2EFE9]/[0.06] leading-[0.82]">
          REGATTA
        </div>
      </div>
    </footer>
  );
}
