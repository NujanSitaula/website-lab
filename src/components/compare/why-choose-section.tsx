"use client";

import Image from "next/image";
import {
  CinematicGridOverlay,
  HeroBackground,
} from "@/components/hero/hero-background";
import type { Dictionary } from "@/i18n/get-dictionary";
import { useCompareScrollTrackRef } from "./page-darkness-controller";

const WHITE_LOGO = "/White%20Logo%20Neuro%20Labs.svg";

type CompareContent = Dictionary["compare"];

function CompareIcon({
  type,
}: {
  type: "negative" | "positive";
}) {
  const isPositive = type === "positive";

  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
        isPositive
          ? "border-white/20 bg-white/10"
          : "border-white/12 bg-white/[0.04]"
      }`}
      aria-hidden
    >
      {isPositive ? (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M2 5.2 4.1 7.3 8 3.3"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M3 3 7 7M7 3 3 7"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      )}
    </span>
  );
}

function CompareList({
  items,
  type,
}: {
  items: string[];
  type: "negative" | "positive";
}) {
  return (
    <ul className="mt-6 space-y-3.5 sm:space-y-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <CompareIcon type={type} />
          <span className="text-sm leading-relaxed text-white/72 sm:text-[15px]">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function CompareLogo() {
  return (
    <span className="relative block h-8 w-8 shrink-0 overflow-hidden rounded-lg bg-white/10">
      <Image
        src={WHITE_LOGO}
        alt=""
        fill
        unoptimized
        className="object-contain p-1.5"
        sizes="32px"
      />
    </span>
  );
}

export function ComparePanel({
  compare,
  fillViewport = true,
}: {
  compare: CompareContent;
  fillViewport?: boolean;
}) {
  return (
    <div
      className={`mx-auto flex w-full max-w-6xl flex-col justify-center px-6 py-16 sm:px-10 sm:py-20 ${
        fillViewport ? "min-h-svh" : "min-h-full"
      }`}
    >
      <h2 className="mx-auto max-w-3xl text-center font-serif text-4xl leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
        {compare.title}
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-7 text-white/58 sm:text-lg">
        {compare.subtitle}
      </p>

      <div className="mx-auto mt-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:mt-12">
        <div className="grid sm:grid-cols-2">
          <div className="border-b border-white/[0.08] px-6 py-8 sm:border-b-0 sm:border-r sm:px-8 sm:py-10">
            <h3 className="text-lg font-medium text-white/90 sm:text-xl">
              {compare.otherTitle}
            </h3>
            <CompareList items={compare.otherItems} type="negative" />
          </div>

          <div className="bg-white/[0.02] px-6 py-8 sm:px-8 sm:py-10">
            <div className="flex items-center gap-3">
              <CompareLogo />
              <h3 className="font-serif text-xl text-white sm:text-2xl">
                {compare.neuroTitle}
              </h3>
            </div>
            <CompareList items={compare.neuroItems} type="positive" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function WhyChooseSection({ compare }: { compare: CompareContent }) {
  const trackRef = useCompareScrollTrackRef();

  return (
    <section
      ref={trackRef}
      data-compare-scroll-track
      data-nav-theme="dark"
      className="relative min-h-svh bg-[#030712]"
    >
      <div className="sticky top-0 min-h-svh overflow-hidden bg-[#030712] text-white">
        <HeroBackground tone="dark" />
        <CinematicGridOverlay className="z-[1]" />

        <div className="relative z-10">
          <ComparePanel compare={compare} />
        </div>
      </div>
    </section>
  );
}
