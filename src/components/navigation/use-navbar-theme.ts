"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import {
  hasPassedCompareSection,
  PAGE_DARKNESS_UPDATE,
  shouldUseCompareDarkNav,
} from "@/components/compare/page-darkness-controller";
import {
  getProcessRevealProgress,
  REVEAL_NAV_COMPLETE,
} from "@/components/process/process-why-choose-reveal";

export type NavTheme = "light" | "dark";

const NAV_THEME_SELECTOR = "[data-nav-theme]";
const DEFAULT_THEME: NavTheme = "dark";
const DETECTION_LINE_FALLBACK = 76;
const DETECTION_LINE_OFFSET = 8;
const PROCESS_REVEAL_UPDATE = "process-reveal-update";

function isNavTheme(value: string | null): value is NavTheme {
  return value === "light" || value === "dark";
}

function getThemeFromElement(element: Element | null): NavTheme | null {
  const section = element?.closest<HTMLElement>(NAV_THEME_SELECTOR);
  const theme = section?.dataset.navTheme ?? null;

  return isNavTheme(theme) ? theme : null;
}

function getDetectionLineY(): number {
  const header = document.querySelector<HTMLElement>("[data-adaptive-navbar]");
  const headerHeight = header?.offsetHeight ?? DETECTION_LINE_FALLBACK;

  return Math.max(1, Math.round(headerHeight + DETECTION_LINE_OFFSET));
}

function getSections(): HTMLElement[] {
  return Array.from(
    document.querySelectorAll<HTMLElement>(NAV_THEME_SELECTOR),
  ).filter((section) => isNavTheme(section.dataset.navTheme ?? null));
}

function isFooterAtNavLine(): boolean {
  const footer = document.querySelector<HTMLElement>(
    'footer[data-nav-theme="dark"]',
  );
  if (!footer) {
    return false;
  }

  const detectionY = getDetectionLineY();
  const rect = footer.getBoundingClientRect();

  return rect.top <= detectionY && rect.bottom > detectionY;
}

function getRevealNavTheme(): NavTheme | null {
  if (hasPassedCompareSection()) {
    return "light";
  }

  const progress = getProcessRevealProgress();

  if (progress <= 0.01) {
    return null;
  }

  if (progress < REVEAL_NAV_COMPLETE) {
    return "light";
  }

  return "dark";
}

function getThemeAtDetectionLine(): NavTheme {
  if (isFooterAtNavLine()) {
    return "dark";
  }

  if (hasPassedCompareSection()) {
    return "light";
  }

  const revealTheme = getRevealNavTheme();
  if (revealTheme) {
    return revealTheme;
  }

  if (shouldUseCompareDarkNav()) {
    return "dark";
  }

  const detectionY = getDetectionLineY();
  const sampleX = Math.max(1, Math.round(window.innerWidth / 2));
  const sampledElement = document.elementFromPoint(sampleX, detectionY);
  const sampledTheme = getThemeFromElement(sampledElement);

  if (sampledTheme) {
    return sampledTheme;
  }

  for (const section of getSections()) {
    if (section.hasAttribute("data-compare-scroll-track")) {
      continue;
    }

    const rect = section.getBoundingClientRect();

    if (rect.top <= detectionY && rect.bottom >= detectionY) {
      const theme = section.dataset.navTheme ?? null;

      if (isNavTheme(theme)) {
        return theme;
      }
    }
  }

  return DEFAULT_THEME;
}

export function useNavbarTheme() {
  const [theme, setTheme] = useState<NavTheme>(DEFAULT_THEME);
  const [isScrolled, setIsScrolled] = useState(false);

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      setTheme(getThemeAtDetectionLine());
      setIsScrolled(window.scrollY > 12);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    let frame = 0;
    let observer: IntersectionObserver | null = null;

    const updateTheme = () => {
      setTheme(getThemeAtDetectionLine());
    };

    const updateScrolledState = () => {
      setIsScrolled(window.scrollY > 12);
    };

    const scheduleThemeUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateTheme);
    };

    const handleScroll = () => {
      updateScrolledState();
      scheduleThemeUpdate();
    };

    const createObserver = () => {
      observer?.disconnect();

      const detectionY = getDetectionLineY();
      const bottomOffset = Math.max(
        0,
        window.innerHeight - detectionY - 1,
      );

      observer = new IntersectionObserver(scheduleThemeUpdate, {
        root: null,
        rootMargin: `-${detectionY}px 0px -${bottomOffset}px 0px`,
        threshold: 0,
      });

      getSections().forEach((section) => observer?.observe(section));
      scheduleThemeUpdate();
    };

    const handleResize = () => {
      createObserver();
    };

    createObserver();
    const scrolledFrame = requestAnimationFrame(updateScrolledState);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener(PAGE_DARKNESS_UPDATE, scheduleThemeUpdate);
    window.addEventListener(PROCESS_REVEAL_UPDATE, scheduleThemeUpdate);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scrolledFrame);
      observer?.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener(PAGE_DARKNESS_UPDATE, scheduleThemeUpdate);
      window.removeEventListener(PROCESS_REVEAL_UPDATE, scheduleThemeUpdate);
    };
  }, []);

  return { theme, isScrolled };
}
