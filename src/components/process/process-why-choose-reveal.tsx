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
const PIN_INTRO_VH = 0.14;

/** Fraction of viewport scroll used to complete the bottom-to-top reveal */
const REVEAL_SCROLL_VH = 0.95;

/** Extra viewport length to hold Why Choose pinned at top after the reveal */
const HOLD_SCROLL_VH = 0.55;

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
  const seamRef = useRef<HTMLDivElement>(null);
  const trackRef = useCompareScrollTrackRef();

  useEffect(() => {
    const driver = driverRef.current;
    const processLayer = processLayerRef.current;
    const compareLayer = compareLayerRef.current;
    const seam = seamRef.current;
    if (!driver || !processLayer || !compareLayer || !seam) return;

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

      const clipTop = (1 - progress) * 100;
      const processClipBottom = progress * 100;

      processLayer.style.clipPath =
        processClipBottom >= 99.5
          ? "inset(0 0 100% 0)"
          : `inset(0 0 ${processClipBottom.toFixed(2)}% 0)`;
      processLayer.style.transform = `translateY(${-progress * 10}px)`;
      processLayer.style.filter = `brightness(${1 - progress * 0.06})`;

      compareLayer.style.clipPath =
        clipTop <= 0.5 ? "none" : `inset(${clipTop.toFixed(2)}% 0 0 0)`;

      const depth = 0.982 + progress * 0.018;
      compareLayer.style.transform = `scale(${depth})`;
      compareLayer.style.filter = `brightness(${0.9 + progress * 0.1})`;

      seam.style.top = `${clipTop}%`;
      seam.style.opacity =
        progress > 0.03 && progress < 0.97 ? String(0.14 + progress * 0.08) : "0";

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
          className="absolute inset-0 z-0 flex flex-col overflow-hidden bg-[#030712] text-white will-change-[clip-path,transform,filter]"
          style={{ clipPath: "inset(100% 0 0 0)" }}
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
          className="absolute inset-0 z-10 bg-white text-zinc-950 shadow-[0_28px_90px_rgba(3,7,18,0.16)] will-change-[clip-path,transform,filter]"
        >
          <ProcessSectionContent process={process} pinned className="h-full" />
        </div>

        <div
          ref={seamRef}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 z-20 h-px -translate-y-px bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0"
        />
      </div>
    </section>
  );
}
