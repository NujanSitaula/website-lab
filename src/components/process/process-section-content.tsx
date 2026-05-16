"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { ProcessWorkflowPanel } from "./process-workflow-panel";

type ProcessContent = Dictionary["process"];

const AVATAR_COLORS = ["bg-blue-500", "bg-violet-500", "bg-teal-500"] as const;

export function ProcessSectionContent({
  process,
  pinned = false,
  className = "",
}: {
  process: ProcessContent;
  pinned?: boolean;
  className?: string;
}) {
  const [activeTab, setActiveTab] = useState(0);
  const step = process.steps[activeTab] ?? process.steps[0];
  const outerSpacing = pinned
    ? "flex min-h-full flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:py-12"
    : "px-6 pb-16 pt-6 sm:px-10 sm:pb-20 sm:pt-8 lg:pb-24";

  return (
    <div className={`mx-auto max-w-6xl ${outerSpacing} ${className}`}>
      <h2
        className={`mx-auto max-w-4xl text-center font-serif leading-tight tracking-tight text-zinc-950 ${
          pinned
            ? "text-3xl sm:text-5xl lg:text-[3.25rem]"
            : "text-4xl sm:text-5xl lg:text-[3.25rem]"
        }`}
      >
        {process.title}
      </h2>

      <div
        role="tablist"
        aria-label={process.label}
        className={`flex flex-wrap items-center justify-center border-b border-zinc-200 ${
          pinned ? "mt-7 gap-6 sm:mt-10 sm:gap-10" : "mt-10 gap-8 sm:mt-12 sm:gap-12"
        }`}
      >
        {process.tabs.map((tab, index) => {
          const isActive = index === activeTab;

          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`process-panel-${index}`}
              id={`process-tab-${index}`}
              onClick={() => setActiveTab(index)}
              className={`relative -mb-px text-base transition-colors ${
                isActive
                  ? "font-semibold text-zinc-950"
                  : "font-medium text-zinc-500 hover:text-zinc-700"
              } ${pinned ? "pb-3" : "pb-4"}`}
            >
              {tab}
              <span
                className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-zinc-950 transition-opacity duration-200 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden
              />
            </button>
          );
        })}
      </div>

      <div
        key={activeTab}
        id={`process-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`process-tab-${activeTab}`}
        className={`grid items-center motion-safe:animate-[feature-fade_260ms_ease-out] lg:grid-cols-2 ${
          pinned ? "mt-8 gap-8 lg:mt-10 lg:gap-12" : "mt-12 gap-10 lg:mt-14 lg:gap-14"
        }`}
      >
        <div>
          <ProcessWorkflowPanel
            tabIndex={activeTab}
            organizeIllustration={process.organizeIllustration}
            assistIllustration={process.assistIllustration}
          />
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
            {step.step}
          </p>
          <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.5rem]">
            {step.title}
          </h3>
          <p className="mt-5 max-w-lg text-base leading-7 text-zinc-600">
            {step.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              type="button"
              className="rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              {process.cta}
            </button>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2" aria-hidden>
                {AVATAR_COLORS.map((color, index) => (
                  <span
                    key={color}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold text-white ${color}`}
                    style={{ zIndex: AVATAR_COLORS.length - index }}
                  />
                ))}
              </div>
              <p className="text-sm text-zinc-500">{process.trust}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
