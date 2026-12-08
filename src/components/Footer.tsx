import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { REGATTA_CONFIG } from "@/data/regatta";

export default function Footer() {
  return (
    <footer className="bg-[#050505] text-[#F4F3EF] pt-20 pb-10 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Monumental Footer Title */}
        <div className="border-b border-white/15 pb-12 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-block rounded-2xl bg-[#F4F3EF] px-4 py-2.5">
              <img
                src="/logo_99.png"
                alt="99th COEP Regatta — Legacy in Motion"
                className="h-10 sm:h-12 w-auto object-contain mix-blend-multiply"
              />
            </div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#FF4D00]">
              Est. 1928 · COEP Technological University
            </p>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-light leading-none">
              99<span className="italic text-[#C89D54]">th</span> COEP Regatta
            </h2>
          </div>

          <a
            href={REGATTA_CONFIG.inauguration.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-mono-tech uppercase tracking-wider hover:bg-white hover:text-[#050505] transition-colors self-start lg:self-auto"
          >
            COEP Boat Club · Pune
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Columns */}
        <div className="grid sm:grid-cols-3 gap-10 pb-14 border-b border-white/10 text-sm">
          <div className="space-y-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
              Exhibition
            </h3>
            <ul className="space-y-2 text-white/75">
              <li>
                <Link href="/#inauguration" className="hover:text-[#FF4D00] transition-colors">
                  01 · Inauguration Ceremony
                </Link>
              </li>
              <li>
                <Link href="/#legacy" className="hover:text-[#FF4D00] transition-colors">
                  02 · Legacy (1928)
                </Link>
              </li>
              <li>
                <Link href="/#events" className="hover:text-[#FF4D00] transition-colors">
                  03 · Five Spectacles
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#FF4D00] transition-colors">
                  04 · Full Photo Archive
                </Link>
              </li>
              <li>
                <Link href="/#team" className="hover:text-[#FF4D00] transition-colors">
                  05 · The 99th Core
                </Link>
              </li>
              <li>
                <Link href="/#sponsors" className="hover:text-[#FF4D00] transition-colors">
                  06 · Partners
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
              Contact
            </h3>
            <div className="space-y-2 text-white/75">
              <p>{REGATTA_CONFIG.inauguration.address}</p>
              <p>
                <a
                  href={`mailto:${REGATTA_CONFIG.contact.email}`}
                  className="hover:text-[#FF4D00] transition-colors"
                >
                  {REGATTA_CONFIG.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={REGATTA_CONFIG.contact.mediaContactTel}
                  className="hover:text-[#FF4D00] transition-colors"
                >
                  {REGATTA_CONFIG.contact.mediaContactName} ·{" "}
                  {REGATTA_CONFIG.contact.mediaContactPhone}
                </a>
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
              Socials
            </h3>
            <div className="flex flex-wrap gap-2">
              <a
                href={REGATTA_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-mono-tech uppercase tracking-wider hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
              >
                Instagram
              </a>
              <a
                href={REGATTA_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-mono-tech uppercase tracking-wider hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={REGATTA_CONFIG.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-mono-tech uppercase tracking-wider hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
              >
                X / Twitter
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-[11px] uppercase tracking-widest text-white/40">
          <span>© {new Date().getFullYear()} COEP Regatta · 99th Edition</span>
          <span>Towards the Centenary</span>
        </div>
      </div>
    </footer>
  );
}
