"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { riverAudio } from "@/lib/riverAudio";

gsap.registerPlugin(ScrollTrigger);

interface MotionContextValue {
  velocity: number;
  reducedMotion: boolean;
  audioEnabled: boolean;
  toggleAudio: () => Promise<void>;
  playTick: (pitch?: number) => void;
  scrollTo: (target: string | number) => void;
  setScrollLocked: (locked: boolean) => void;
}

const MotionContext = createContext<MotionContextValue>({
  velocity: 0,
  reducedMotion: false,
  audioEnabled: false,
  toggleAudio: async () => {},
  playTick: () => {},
  scrollTo: () => {},
  setScrollLocked: () => {},
});

export function useRegattaMotion() {
  return useContext(MotionContext);
}

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [velocity, setVelocity] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(media.matches);
    updatePreference();
    media.addEventListener("change", updatePreference);

    if (media.matches) {
      return () => media.removeEventListener("change", updatePreference);
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", (e: { velocity?: number }) => {
      ScrollTrigger.update();
      setVelocity(e.velocity ?? 0);
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      media.removeEventListener("change", updatePreference);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    return () => {
      riverAudio.stop();
    };
  }, []);

  const toggleAudio = useCallback(async () => {
    const next = await riverAudio.toggle();
    setAudioEnabled(next);
    if (next) {
      riverAudio.playTick(640);
    }
  }, []);

  const playTick = useCallback((pitch?: number) => {
    riverAudio.playTick(pitch);
  }, []);

  const scrollTo = useCallback((target: string | number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else if (typeof target === "string") {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: "auto" });
    } else {
      window.scrollTo(0, target);
    }
  }, []);

  const setScrollLocked = useCallback((locked: boolean) => {
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = locked ? "hidden" : "";
      document.body.style.overflow = locked ? "hidden" : "";
    }
    if (lenisRef.current) {
      if (locked) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }
  }, []);

  const value = useMemo(
    () => ({
      velocity,
      reducedMotion,
      audioEnabled,
      toggleAudio,
      playTick,
      scrollTo,
      setScrollLocked,
    }),
    [velocity, reducedMotion, audioEnabled, toggleAudio, playTick, scrollTo, setScrollLocked]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}
