"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";

type TestimonialsContent = Dictionary["testimonials"];
type TestimonialItem = TestimonialsContent["items"][number];

function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M12.5 15 7.5 10l5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M7.5 15 12.5 10l-5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  const initials = item.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="grid overflow-hidden rounded-xl bg-[#f3f4f6] sm:rounded-2xl md:min-h-[320px] md:grid-cols-[minmax(240px,36%)_1fr] lg:min-h-[360px]">
      <div className="relative aspect-square w-full md:aspect-auto md:min-h-full">
        {item.imageSrc ? (
          <Image
            src={item.imageSrc}
            alt={item.imageAlt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 360px"
            priority
          />
        ) : (
          <div
            className="flex h-full min-h-[240px] w-full items-center justify-center bg-zinc-200/70 md:min-h-full"
            aria-hidden
          >
            <span className="text-5xl font-medium text-zinc-400">{initials}</span>
          </div>
        )}
      </div>

      <div className="flex min-h-0 flex-col justify-between px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
        <blockquote className="text-lg leading-relaxed text-zinc-800 motion-safe:animate-[feature-fade_260ms_ease-out] sm:text-xl sm:leading-relaxed">
          &ldquo;{item.quote}&rdquo;
        </blockquote>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-6 motion-safe:animate-[feature-fade_260ms_ease-out] sm:mt-10">
          <div className="min-w-0">
            <p className="text-base font-semibold text-zinc-950 sm:text-lg">{item.name}</p>
            <p className="mt-0.5 text-sm text-zinc-600 sm:text-[15px]">{item.role}</p>
          </div>

          <div className="shrink-0 text-right">
            <p className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.25rem] lg:leading-none">
              {item.statValue}
            </p>
            <p className="mt-1 text-sm text-zinc-600">{item.statLabel}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialsContent;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = testimonials.items.length;
  const item = testimonials.items[activeIndex] ?? testimonials.items[0];

  const goPrev = useCallback(() => {
    setActiveIndex((index) => (index - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setActiveIndex((index) => (index + 1) % count);
  }, [count]);

  return (
    <section
      data-nav-theme="light"
      className="relative isolate overflow-hidden bg-[#f4f4f6] px-6 py-16 sm:px-10 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#030712]/6 to-transparent"
      />

      <div className="relative mx-auto max-w-6xl">
        <header className="text-center">
          <h2 className="mx-auto max-w-4xl font-serif text-4xl leading-tight tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.25rem]">
            {testimonials.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
            {testimonials.subtitle}
          </p>
        </header>

        <div className="mt-10 sm:mt-12">
          <TestimonialCard key={`${item.name}-${activeIndex}`} item={item} />

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label={testimonials.prevLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              <ChevronLeft />
            </button>

            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label={testimonials.title}
            >
              {testimonials.items.map((entry, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={entry.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${entry.name}, ${index + 1} of ${count}`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive ? "w-7 bg-zinc-900" : "w-2 bg-zinc-300 hover:bg-zinc-400"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label={testimonials.nextLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
