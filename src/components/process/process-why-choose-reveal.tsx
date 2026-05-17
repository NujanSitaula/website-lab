"use client";

import { useCompareScrollTrackRef } from "@/components/compare/page-darkness-controller";
import { ComparePanel } from "@/components/compare/why-choose-section";
import {
  CinematicGridOverlay,
  HeroBackground,
} from "@/components/hero/hero-background";
import type { Dictionary } from "@/i18n/get-dictionary";
import { useEffect, useRef } from "react";
import { ProcessSectionContent } from "./process-section-content";

/** Small pause after the process section pins before the next layer starts revealing */
const PIN_INTRO_VH = 0.1;

/** Fraction of viewport scroll used to move the pinned front layer upward */
const REVEAL_SCROLL_VH = 0.72;

/** Extra viewport length to hold Why Choose pinned at top after the reveal */
const HOLD_SCROLL_VH = 0.12;

export const REVEAL_NAV_COMPLETE = 0.98;

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function getProcessRevealProgress(): number {
  if (typeof document === "undefined") return 0;

  const raw = getComputedStyle(document.documentElement).getPropertyValue(
    "--process-reveal-progress",
  );

  const value = Number.parseFloat(raw);
  return Number.isFinite(value) ? clamp(value) : 0;
}

export function ProcessWhyChooseReveal({
  process,
  compare,
}: {
  process: Dictionary["process"];
  compare: Dictionary["compare"];
}) {
  const driverRef = useRef<HTMLDivElement>(null);
  const processLayerRef = useRef<HTMLDivElement>(null);
  const compareLayerRef = useRef<HTMLDivElement>(null);
  const trackRef = useCompareScrollTrackRef();

  useEffect(() => {
    const driver = driverRef.current;
    const processLayer = processLayerRef.current;
    const compareLayer = compareLayerRef.current;
    if (!driver || !processLayer || !compareLayer) return;

    let frame = 0;

    const measure = () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const rect = driver.getBoundingClientRect();
      const viewport = window.innerHeight;
      const introDistance = Math.max(0, viewport * PIN_INTRO_VH);
      const revealDistance = Math.max(1, viewport * REVEAL_SCROLL_VH);
      const raw = clamp((-rect.top - introDistance) / revealDistance);
      const progress = prefersReduced
        ? raw > 0.04
          ? 1
          : 0
        : easeOutCubic(raw);

      processLayer.style.transform = `translate3d(0, ${(-progress * 100).toFixed(
        3,
      )}%, 0)`;

      document.documentElement.style.setProperty(
        "--process-reveal-progress",
        progress.toFixed(4),
      );

      window.dispatchEvent(new CustomEvent("process-reveal-update"));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.documentElement.style.removeProperty("--process-reveal-progress");
    };
  }, []);

  const bindCompareRef = (node: HTMLDivElement | null) => {
    compareLayerRef.current = node;
    trackRef(node);
  };

  const driverHeight = `${(1 + PIN_INTRO_VH + REVEAL_SCROLL_VH + HOLD_SCROLL_VH) * 100}vh`;

  return (
    <section
      id="why-choose"
      ref={driverRef}
      className="relative isolate"
      style={{ minHeight: driverHeight }}
      aria-label={compare.title}
    >
      <div className="sticky top-0 h-svh min-h-[720px] w-full overflow-hidden max-sm:min-h-[860px]">
        <div
          ref={bindCompareRef}
          data-compare-scroll-track
          data-nav-theme="dark"
          className="absolute inset-0 z-0 flex flex-col overflow-hidden bg-[#030712] text-white"
        >
          <HeroBackground tone="dark" />
          <CinematicGridOverlay className="z-[1]" />
          <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-center">
            <ComparePanel compare={compare} fillViewport={false} />
          </div>
        </div>

        <div
          ref={processLayerRef}
          data-nav-theme="light"
          className="absolute inset-0 z-10 bg-white text-zinc-950 shadow-[0_28px_90px_rgba(3,7,18,0.16)] will-change-transform"
        >
          <ProcessSectionContent process={process} pinned className="h-full" />
        </div>
      </div>
    </section>
  );
}
