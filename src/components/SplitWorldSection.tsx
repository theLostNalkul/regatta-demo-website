"use client";

import { useRef, useState } from "react";
import { ArrowsLeftRight } from "@phosphor-icons/react";
import { useRegattaMotion } from "@/components/MotionProvider";

export default function SplitWorldSection() {
  const { playTick } = useRegattaMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(8, Math.min(92, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
    playTick(680);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  return (
    <section
      id="duality"
      aria-label="Day Craft and Night Fire River Duality"
      className="relative bg-[#0A0A0A] border-b border-[rgba(242,239,233,0.12)]"
    >
      {/* Top Bar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(242,239,233,0.12)]">
        <div>
          <p className="font-hud type-hud uppercase text-[#C8A15A]">
            CHAPTER 03 / RIVER DUALITY
          </p>
          <h2 className="font-clash text-2xl sm:text-4xl font-bold uppercase text-[#F2EFE9] mt-1">
            Day Craft{" "}
            <span className="font-editorial italic font-normal text-[#C8A15A]">
              &amp;
            </span>{" "}
            Night Fire
          </h2>
        </div>

        <div className="flex items-center gap-2 font-hud text-[10px] uppercase">
          <button
            type="button"
            onClick={() => {
              playTick(740);
              setSplitPct(85);
            }}
            className="px-3 py-1.5 border border-[rgba(242,239,233,0.16)] text-[#F2EFE9] hover:border-[#C8A15A] cursor-pointer"
          >
            DAY CRAFT
          </button>
          <button
            type="button"
            onClick={() => {
              playTick(660);
              setSplitPct(50);
            }}
            className="px-3 py-1.5 border border-[#C8A15A] text-[#C8A15A] cursor-pointer"
          >
            50 / 50
          </button>
          <button
            type="button"
            onClick={() => {
              playTick(580);
              setSplitPct(15);
            }}
            className="px-3 py-1.5 border border-[rgba(242,239,233,0.16)] text-[#F2EFE9] hover:border-[#D94E28] cursor-pointer"
          >
            NIGHT FIRE
          </button>
        </div>
      </div>

      {/* Interactive Split Curtain */}
      <div
        ref={stageRef}
        data-cursor="DRAG"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative h-[68vh] min-h-[460px] max-h-[760px] w-full overflow-hidden select-none touch-none cursor-ew-resize"
      >
        {/* Base Layer: NIGHT FIRE (Mula Midnight + Mashaal Ember) */}
        <div className="absolute inset-0 bg-[#0D1B22] text-[#F2EFE9]">
          <img
            src="/events/mashaal.jpg"
            alt="Night Fire — Mashaal Dance torches on the Mula River"
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0D1B22]/55 to-[#0A0A0A]/65" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(217,78,40,0.22),transparent_55%)]" />

          <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 sm:px-12 py-10 flex flex-col justify-between items-end text-right">
            <span className="font-hud text-[11px] uppercase px-3 py-1 border border-[#D94E28]/60 bg-[#0A0A0A]/75 text-[#F2EFE9]">
              18:30 — 21:30 · NOCTURNAL PROGRAMME
            </span>

            <div className="max-w-md space-y-3">
              <p className="font-hud text-xs uppercase text-[#D94E28]">
                MULA MIDNIGHT · TORCHLIGHT
              </p>
              <h3 className="font-clash text-4xl sm:text-6xl font-bold uppercase text-[#F2EFE9]">
                NIGHT <span className="font-editorial italic font-normal text-[#C8A15A]">Fire</span>
              </h3>
              <p className="font-cabinet text-sm sm:text-base text-[#F2EFE9]/85">
                Illuminated arrow chevrons, LED-core kayak choreography, and flaming kerosene
                Mashaal torches gliding in silent formation across pitch-black river water.
              </p>
            </div>
          </div>
        </div>

        {/* Clipped Foreground Layer: DAY CRAFT (Archival Vellum) */}
        <div
          className="absolute inset-0 bg-[#EAE5DA] text-[#0A0A0A] will-change-[clip-path]"
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
        >
          <img
            src="/events/shell.jpg"
            alt="Day Craft — Shell Games 500m sprints on the Mula River"
            className="h-full w-full object-cover opacity-35 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#EAE5DA]/90 via-[#EAE5DA]/55 to-transparent" />

          <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 sm:px-12 py-10 flex flex-col justify-between items-start text-left">
            <span className="font-hud text-[11px] uppercase px-3 py-1 border border-[rgba(10,10,10,0.28)] bg-[#EAE5DA]/90 text-[#0A0A0A]">
              09:00 — 18:00 · DAYLIGHT PROGRAMME
            </span>

            <div className="max-w-md space-y-3">
              <p className="font-hud text-xs uppercase text-[#4D4A44]">
                ARCHIVAL VELLUM · PRECISION
              </p>
              <h3 className="font-clash text-4xl sm:text-6xl font-bold uppercase text-[#0A0A0A]">
                DAY <span className="font-editorial italic font-normal text-[#8F723B]">Craft</span>
              </h3>
              <p className="font-cabinet text-sm sm:text-base text-[#0A0A0A]/85">
                500-meter Olympic sculling sprints, coxswain cadence, inter-departmental aquatic
                telematches, and Burma-teak wooden punt formations in crisp daylight.
              </p>
            </div>
          </div>
        </div>

        {/* Hairline Divider & Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 z-20 w-px bg-[#C8A15A]"
          style={{ left: `${splitPct}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center bg-[#0A0A0A] border border-[#C8A15A] text-[#F2EFE9]">
            <ArrowsLeftRight weight="light" className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Accessible Range Control for Keyboard Users */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 flex items-center gap-4 font-hud text-[10px] uppercase text-[#969C9E]">
        <label htmlFor="duality-slider" className="shrink-0">
          CURTAIN BALANCE
        </label>
        <input
          id="duality-slider"
          type="range"
          min={8}
          max={92}
          value={Math.round(splitPct)}
          onChange={(e) => setSplitPct(Number(e.target.value))}
          className="w-full accent-[#C8A15A] cursor-pointer"
        />
        <span className="shrink-0 text-[#C8A15A]">{Math.round(splitPct)}%</span>
      </div>
    </section>
  );
}
