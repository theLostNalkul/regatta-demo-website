"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Inauguration", href: "/#inauguration" },
  { label: "Legacy", href: "/#legacy" },
  { label: "Events", href: "/#events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Team", href: "/#team" },
  { label: "Partners", href: "/#sponsors" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto">
        <nav className="flex items-center justify-between rounded-full bg-[#F4F3EF]/85 backdrop-blur-xl border border-black/12 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
          {/* Left Pill Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 pl-2 pr-3 py-1 rounded-full hover:bg-black/5 transition-colors"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0A0A0A] text-[#F4F3EF] font-mono-tech text-[10px] font-bold">
              99
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-tight text-[#0A0A0A]">
              COEP Regatta
            </span>
          </Link>

          {/* Center Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[#0A0A0A]/70 hover:text-[#0A0A0A] hover:bg-black/5 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-1.5">
            <Link
              href="/#inauguration"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-xs font-medium text-[#F4F3EF] hover:bg-[#FF4D00] transition-colors"
            >
              Ceremony
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden inline-flex items-center justify-center rounded-full p-2 text-[#0A0A0A] hover:bg-black/5 transition-colors"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Pill Drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-2 rounded-3xl bg-[#F4F3EF]/95 backdrop-blur-xl border border-black/12 p-4 shadow-xl space-y-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-2xl px-4 py-2.5 text-sm font-medium text-[#0A0A0A] hover:bg-black/5 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/#inauguration"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2.5 text-xs font-medium text-[#F4F3EF]"
              >
                99th Ceremony Details
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
