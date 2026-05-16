"use client";

import { useEffect, type RefObject } from "react";

export function useHeroParallax(
  sectionRef: RefObject<HTMLElement | null>,
  backgroundRef: RefObject<HTMLDivElement | null>,
  contentRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let frame = 0;

    const update = () => {
      const section = sectionRef.current;
      const background = backgroundRef.current;
      const content = contentRef.current;
      if (!section || !background || !content) return;

      if (prefersReducedMotion.matches) {
        background.style.transform = "";
        content.style.opacity = "";
        content.style.transform = "";
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollOffset = Math.max(0, -rect.top);
      const progress = Math.min(scrollOffset / Math.max(rect.height, 1), 1);

      background.style.transform = `translate3d(0, ${scrollOffset * 0.34}px, 0) scale(${1.06 + progress * 0.04})`;
      content.style.opacity = `${1 - progress * 0.34}`;
      content.style.transform = `translate3d(0, ${scrollOffset * 0.16}px, 0)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    prefersReducedMotion.addEventListener("change", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      prefersReducedMotion.removeEventListener("change", onScroll);
    };
  }, [sectionRef, backgroundRef, contentRef]);
}
