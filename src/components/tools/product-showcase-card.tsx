"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { ProductMockup } from "./product-mockup";

type ToolCard = Dictionary["tools"]["cards"][number];

const PRODUCT_ACCENTS = [
  "border-l-blue-500",
  "border-l-indigo-500",
  "border-l-violet-500",
  "border-l-teal-500",
] as const;

export function ProductShowcaseCard({
  card,
  cardIndex,
}: {
  card: ToolCard;
  cardIndex: number;
}) {
  const [activeTab, setActiveTab] = useState(0);
  const accent = PRODUCT_ACCENTS[cardIndex % PRODUCT_ACCENTS.length];
  const active = card.tabs[activeTab] ?? card.tabs[0];

  return (
    <article className="h-[min(66svh,38rem)] min-h-[31rem] overflow-hidden rounded-2xl border border-zinc-200 bg-white sm:rounded-3xl">
      <div className="grid h-full gap-0 lg:grid-cols-[minmax(22rem,0.82fr)_minmax(0,1.18fr)]">
        <div className="flex min-h-0 flex-col p-7 sm:p-8 lg:p-10">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50">
              <span className="text-sm font-bold text-zinc-900">
                {card.product.slice(5, 7).toUpperCase()}
              </span>
            </div>
            <p className="text-lg font-semibold tracking-tight text-zinc-900">
              {card.product}
            </p>
          </div>

          <div className="min-h-0 space-y-1.5">
            {card.tabs.map((tab, index) => {
              const isActive = index === activeTab;
              return (
                <button
                  key={tab.title}
                  type="button"
                  onClick={() => setActiveTab(index)}
                  className={`group w-full rounded-lg px-4 py-3.5 text-left transition-colors ${
                    isActive ? "bg-zinc-100" : "hover:bg-zinc-50"
                  }`}
                >
                  <div className="flex gap-3">
                    <span
                      className={`mt-1 h-5 w-0.5 shrink-0 rounded-full transition-opacity ${
                        isActive
                          ? `${accent.replace("border-l-", "bg-")} opacity-100`
                          : "bg-transparent opacity-0"
                      }`}
                      aria-hidden
                    />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-base font-semibold transition-colors ${
                          isActive ? "text-zinc-900" : "text-zinc-500"
                        }`}
                      >
                        {tab.title}
                      </p>
                      {isActive && (
                        <p className="mt-2 max-w-md text-sm leading-6 text-zinc-500 motion-safe:animate-[feature-fade_220ms_ease-out]">
                          {tab.description}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-h-0 border-t border-zinc-200 bg-zinc-50 p-4 sm:p-6 lg:border-l lg:border-t-0 lg:p-7">
          <div className="h-full overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
            <ProductMockup
              product={card.product}
              tabTitle={active.title}
              cardIndex={cardIndex}
              tabIndex={activeTab}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
