"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";

export const PAGE_DARKNESS_UPDATE = "page-darkness-update";
export const COMPARE_SCROLL_TRACK_SELECTOR = "[data-compare-scroll-track]";

type PageDarknessContextValue = {
  registerTrack: (element: HTMLElement | null) => void;
};

const PageDarknessContext = createContext<PageDarknessContextValue | null>(
  null,
);

export function useCompareScrollTrackRef() {
  const context = useContext(PageDarknessContext);
  const trackRef = useCallback(
    (element: HTMLElement | null) => {
      context?.registerTrack(element);
    },
    [context],
  );

  return trackRef;
}

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function getHeaderLineY(): number {
  const header = document.querySelector<HTMLElement>("[data-adaptive-navbar]");
  const headerHeight = header?.offsetHeight ?? 76;
  return Math.max(1, Math.round(headerHeight + 8));
}

function isCompareSectionActive(rect: DOMRect): boolean {
  const revealRaw =
    typeof document !== "undefined"
      ? getComputedStyle(document.documentElement).getPropertyValue(
          "--process-reveal-progress",
        )
      : "0";
  const revealProgress = Number.parseFloat(revealRaw);

  if (Number.isFinite(revealProgress) && revealProgress < 0.98) {
    return false;
  }

  const headerLine = getHeaderLineY();
  return rect.top <= headerLine && rect.bottom > headerLine;
}

export function readCompareDarkness(track?: HTMLElement | null): number {
  const element =
    track ?? document.querySelector<HTMLElement>(COMPARE_SCROLL_TRACK_SELECTOR);
  if (!element) {
    return 0;
  }

  const raw = getComputedStyle(element).getPropertyValue("--page-darkness").trim();
  const value = Number.parseFloat(raw);
  return Number.isFinite(value) ? clamp(value) : 0;
}

function getCompareDriverElement(track?: HTMLElement | null): HTMLElement | null {
  const element =
    track ?? document.querySelector<HTMLElement>(COMPARE_SCROLL_TRACK_SELECTOR);
  if (!element) {
    return null;
  }

  return element.closest("section");
}

/** True once the Why Choose block has scrolled above the nav detection line */
export function hasPassedCompareSection(track?: HTMLElement | null): boolean {
  const driver = getCompareDriverElement(track);
  if (!driver) {
    return false;
  }

  const rect = driver.getBoundingClientRect();
  return rect.bottom <= getHeaderLineY();
}

export function shouldUseCompareDarkNav(track?: HTMLElement | null): boolean {
  if (hasPassedCompareSection(track)) {
    return false;
  }

  const revealProgress = Number.parseFloat(
    typeof document !== "undefined"
      ? getComputedStyle(document.documentElement).getPropertyValue(
          "--process-reveal-progress",
        ) || "0"
      : "0",
  );

  if (Number.isFinite(revealProgress) && revealProgress < 0.98) {
    return false;
  }

  const element =
    track ?? document.querySelector<HTMLElement>(COMPARE_SCROLL_TRACK_SELECTOR);
  if (!element) {
    return false;
  }

  const darkness = readCompareDarkness(element);
  if (darkness < 1) {
    return false;
  }

  const rect = element.getBoundingClientRect();
  return rect.top <= getHeaderLineY() + 2;
}

function applyDarkness(track: HTMLElement, rect: DOMRect) {
  const nextDarkness = isCompareSectionActive(rect) ? "1" : "0";
  const currentDarkness = track.style.getPropertyValue("--page-darkness");

  if (currentDarkness === nextDarkness) {
    return;
  }

  track.style.setProperty("--page-darkness", nextDarkness);
  window.dispatchEvent(new CustomEvent(PAGE_DARKNESS_UPDATE));
}

export function PageDarknessController({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef(0);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    const rect = track.getBoundingClientRect();
    applyDarkness(track, rect);
  }, []);

  const registerTrack = useCallback(
    (element: HTMLElement | null) => {
      trackRef.current = element;

      if (!element) {
        return;
      }

      measure();
    },
    [measure],
  );

  useEffect(() => {
    const scheduleMeasure = () => {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(measure);
    };

    scheduleMeasure();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);

      if (trackRef.current) {
        trackRef.current.style.removeProperty("--page-darkness");
      }
    };
  }, [measure]);

  return (
    <PageDarknessContext.Provider value={{ registerTrack }}>
      {children}
    </PageDarknessContext.Provider>
  );
}
