"use client";

import { useRef } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { HeroBackground } from "./hero-background";
import { PartnerStrip } from "./partner-strip";
import { useHeroParallax } from "./use-hero-parallax";

function ArrowRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroSection({ dictionary }: { dictionary: Dictionary }) {
  const { hero, partners } = dictionary;
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  useHeroParallax(sectionRef, backgroundRef, heroContentRef);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative flex min-h-screen flex-col overflow-hidden bg-[#030712]"
    >
      <div
        ref={backgroundRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        aria-hidden
      >
        <HeroBackground />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="flex min-h-0 flex-1 flex-col">
          <div
            ref={heroContentRef}
            className="relative flex flex-1 flex-col items-center justify-center px-6 pb-8 pt-4 text-center will-change-transform sm:px-10"
          >
            <h1 className="max-w-4xl text-4xl leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="font-semibold">{hero.titleBrand}</span>{" "}
              <span className="font-serif text-white/95">{hero.titleSuffix}</span>
            </h1>
            <p className="mt-5 max-w-md text-base text-white/60 sm:text-lg">
              {hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                className="flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-zinc-900 transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {hero.cta}
                <ArrowRight />
              </button>
              <a
                href="#tools"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10"
              >
                {hero.discoverCta}
              </a>
            </div>
          </div>

          <PartnerStrip partners={partners} />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
