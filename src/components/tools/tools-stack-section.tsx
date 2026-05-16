"use client";

import { useEffect, useRef } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { ProductShowcaseCard } from "./product-showcase-card";

const CARD_WIDTH_CLASS = "w-[min(86vw,74rem)]";

export function ToolsStackSection({
  tools,
}: {
  tools: Dictionary["tools"];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    if (!section || !sticky || !track) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let frame = 0;
    let maxScroll = 0;

    const measure = () => {
      if (prefersReducedMotion.matches || tools.cards.length <= 1) {
        section.style.height = "auto";
        maxScroll = 0;
        return;
      }

      const cardEls = track.querySelectorAll<HTMLElement>("[data-tool-card]");
      const firstCard = cardEls[0];
      const lastCard = cardEls[cardEls.length - 1];

      if (!firstCard || !lastCard) {
        maxScroll = 0;
        return;
      }

      const edgePadding = Math.max(
        0,
        sticky.clientWidth / 2 - firstCard.offsetWidth / 2,
      );
      track.style.paddingLeft = `${edgePadding}px`;
      track.style.paddingRight = `${edgePadding}px`;

      const firstCenter = firstCard.offsetLeft + firstCard.offsetWidth / 2;
      const lastCenter = lastCard.offsetLeft + lastCard.offsetWidth / 2;
      maxScroll = Math.max(0, lastCenter - firstCenter);

      section.style.height = `${window.innerHeight + maxScroll}px`;
    };

    const update = () => {
      if (prefersReducedMotion.matches) {
        track.style.transform = "";
        return;
      }

      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      track.style.transform = `translate3d(${-progress * maxScroll}px, 0, 0)`;
    };

    const layout = () => {
      measure();
      update();
    };

    const requestScrollUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    const resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(track);
    resizeObserver.observe(sticky);

    layout();
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", layout, { passive: true });
    prefersReducedMotion.addEventListener("change", layout);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", requestScrollUpdate);
      window.removeEventListener("resize", layout);
      prefersReducedMotion.removeEventListener("change", layout);
    };
  }, [tools.cards.length]);

  return (
    <section
      id="tools"
      ref={sectionRef}
      data-nav-theme="light"
      className="relative bg-[#f4f4f6]"
    >
      <div
        ref={stickyRef}
        className="sticky top-20 flex h-[calc(100svh-5rem)] flex-col overflow-hidden sm:top-[4.75rem] sm:h-[calc(100svh-4.75rem)]"
      >
        <div className="shrink-0 px-6 pb-4 pt-6 text-center sm:px-10 sm:pb-5 sm:pt-8">
          <h2 className="mx-auto max-w-4xl text-center font-serif text-4xl leading-tight tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.25rem]">
            {tools.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-zinc-600 sm:text-lg">
            {tools.subtitle}
          </p>
        </div>

        <div className="relative min-h-0 flex-1">
          <div
            ref={trackRef}
            className="flex h-full items-start gap-6 pt-2 will-change-transform motion-reduce:overflow-x-auto motion-reduce:overflow-y-hidden motion-reduce:pb-6 sm:gap-8 sm:pt-3"
          >
            {tools.cards.map((card, index) => (
              <div
                key={card.product}
                data-tool-card
                className={`${CARD_WIDTH_CLASS} shrink-0`}
              >
                <ProductShowcaseCard card={card} cardIndex={index} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
