"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { NavTheme } from "@/components/navigation/use-navbar-theme";

const PANEL_DURATION_MS = 280;

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 12 12"
      fill="none"
      className={`opacity-60 transition-transform duration-200 ease-out ${open ? "rotate-180" : ""}`}
      aria-hidden
    >
      <path
        d="M3 4.5L6 7.5L9 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WireframeCube({ light }: { light: boolean }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`absolute -right-6 -top-4 h-44 w-44 ${
        light ? "text-zinc-900/[0.06]" : "text-white/[0.07]"
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden
    >
      <path d="M100 40 L160 70 L160 130 L100 160 L40 130 L40 70 Z" />
      <path d="M100 40 L100 100 M160 70 L100 100 M40 70 L100 100" />
      <path d="M100 100 L100 160 M100 100 L160 130 M100 100 L40 130" />
    </svg>
  );
}

function SectionLabel({
  children,
  light,
}: {
  children: React.ReactNode;
  light: boolean;
}) {
  return (
    <p
      className={`mb-4 text-[11px] font-medium uppercase tracking-[0.14em] ${
        light ? "text-zinc-500" : "text-white/42"
      }`}
    >
      {children}
    </p>
  );
}

function ProductLogoPlaceholder({
  name,
  light,
}: {
  name: string;
  light: boolean;
}) {
  return (
    <div
      className={`flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed transition-colors ${
        light
          ? "border-zinc-300 bg-zinc-50 group-hover:border-zinc-400 group-hover:bg-zinc-100"
          : "border-white/[0.18] bg-white/[0.04] group-hover:border-white/28 group-hover:bg-white/[0.07]"
      }`}
      aria-hidden
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-4 w-4 ${light ? "text-zinc-400" : "text-white/28"}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 14l2.5-2.5a1.5 1.5 0 0 1 2.12 0L16 14" strokeLinecap="round" />
        <circle cx="9" cy="9" r="1" fill="currentColor" stroke="none" />
      </svg>
      <span className="sr-only">{name} logo</span>
    </div>
  );
}

export function useProductsMenuAnimation(open: boolean) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      let visibleFrame = 0;
      const mountFrame = requestAnimationFrame(() => {
        setMounted(true);
        visibleFrame = requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        cancelAnimationFrame(mountFrame);
        cancelAnimationFrame(visibleFrame);
      };
    }

    const hideFrame = requestAnimationFrame(() => setVisible(false));
    const timer = window.setTimeout(() => setMounted(false), PANEL_DURATION_MS);
    return () => {
      cancelAnimationFrame(hideFrame);
      window.clearTimeout(timer);
    };
  }, [open]);

  return { mounted, visible };
}

function FeatureHighlightList({
  features,
  productName,
  light,
}: {
  features: string[];
  productName: string;
  light: boolean;
}) {
  return (
    <ul
      key={productName}
      className="space-y-2.5 motion-safe:animate-[feature-fade_220ms_ease-out]"
    >
      {features.map((item) => (
        <li key={item}>
          <span
            className={`block px-2 py-1 text-sm ${
              light ? "text-zinc-700" : "text-white/88"
            }`}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ProductsMegaMenu({
  menu,
  theme,
  visible,
  onClose,
}: {
  menu: Dictionary["productsMenu"];
  theme: NavTheme;
  visible: boolean;
  onClose: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProduct = menu.platform.items[activeIndex] ?? menu.platform.items[0];
  const light = theme === "light";

  useEffect(() => {
    if (!visible) return;

    const frame = requestAnimationFrame(() => setActiveIndex(0));
    return () => cancelAnimationFrame(frame);
  }, [visible]);

  const panelClass = light
    ? "border-zinc-200/90 bg-white/95 shadow-[0_24px_80px_rgba(15,23,42,0.12)] backdrop-blur-2xl"
    : "border-white/[0.1] bg-[#060b14]/92 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl";

  const dividerClass = light ? "border-zinc-200/90" : "border-white/[0.08]";

  const itemActiveClass = light ? "bg-zinc-100" : "bg-white/[0.07]";
  const itemHoverClass = light ? "hover:bg-zinc-50" : "hover:bg-white/[0.04]";
  const focusRingClass = light
    ? "focus-visible:ring-zinc-400/40"
    : "focus-visible:ring-white/30";

  return (
    <div
      id="products-menu"
      role="region"
      aria-label={menu.platform.label}
      aria-hidden={!visible}
      className={`relative left-1/2 z-50 w-[min(calc(100vw-2rem),64rem)] -translate-x-1/2 transition-opacity duration-200 ease-out ${
        visible
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <div className={`overflow-hidden rounded-xl border ${panelClass}`}>
        <div className="flex flex-col lg:flex-row">
          <div
            className={`min-w-[15.5rem] flex-1 border-b p-5 lg:border-b-0 lg:border-r lg:p-6 ${dividerClass}`}
          >
            <SectionLabel light={light}>{menu.platform.label}</SectionLabel>
            <ul className="space-y-1">
              {menu.platform.items.map((item, index) => (
                <li key={item.name}>
                  <a
                    href={item.href ?? "#"}
                    target={item.href ? "_blank" : undefined}
                    rel={item.href ? "noopener noreferrer" : undefined}
                    className={`group -mx-2 flex gap-3 rounded-md px-2 py-1.5 outline-none transition-colors focus-visible:ring-2 ${focusRingClass} ${
                      index === activeIndex ? itemActiveClass : itemHoverClass
                    }`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={onClose}
                  >
                    <ProductLogoPlaceholder name={item.name} light={light} />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`flex flex-wrap items-center gap-2 text-sm font-semibold ${
                          light
                            ? "text-zinc-900 group-hover:text-zinc-950"
                            : "text-white/95 group-hover:text-white"
                        }`}
                      >
                        {item.name}
                        {item.badge && (
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide ${
                              light
                                ? "bg-emerald-500/12 text-emerald-700"
                                : "bg-emerald-400/15 text-emerald-300/90"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </p>
                      <p
                        className={`mt-0.5 whitespace-nowrap text-sm leading-snug ${
                          light ? "text-zinc-500" : "text-white/48"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`flex-1 border-b p-5 lg:w-52 lg:shrink-0 lg:border-b-0 lg:border-r lg:p-6 ${dividerClass}`}
          >
            <SectionLabel light={light}>{menu.features.label}</SectionLabel>
            {activeProduct && (
              <FeatureHighlightList
                features={activeProduct.features}
                productName={activeProduct.name}
                light={light}
              />
            )}
          </div>

          <div className="relative flex w-full flex-col justify-between overflow-hidden p-5 lg:w-[17.5rem] lg:shrink-0 lg:p-6">
            {light ? (
              <>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-zinc-100 via-zinc-50 to-white" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.12),transparent_55%)]" />
              </>
            ) : (
              <>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-700/50 via-slate-900/80 to-[#030712]" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(96,165,250,0.15),transparent_55%)]" />
              </>
            )}
            <WireframeCube light={light} />

            <div className="relative flex min-h-[11rem] flex-col justify-end">
              <p
                className={`max-w-[14rem] text-lg font-semibold leading-snug tracking-tight ${
                  light ? "text-zinc-900" : "text-white"
                }`}
              >
                {menu.highlight.title}
              </p>
              <button
                type="button"
                className={`mt-5 w-fit rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  light
                    ? "bg-zinc-950 text-white hover:bg-zinc-800"
                    : "bg-white text-zinc-900 hover:bg-white/90"
                }`}
                onClick={onClose}
              >
                {menu.highlight.cta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductsNavItem({
  label,
  open,
  theme,
  onOpenChange,
}: {
  label: string;
  open: boolean;
  theme: NavTheme;
  onOpenChange: (open: boolean) => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closedClass =
    theme === "dark"
      ? "text-white/78 hover:bg-white/[0.06] hover:text-white"
      : "text-zinc-700 hover:bg-zinc-950/[0.05] hover:text-zinc-950";

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onOpenChange(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-expanded={open}
      aria-haspopup="true"
      aria-controls="products-menu"
      onClick={() => onOpenChange(!open)}
      className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-base transition-colors duration-200 ${
        open
          ? theme === "dark"
            ? "bg-white/10 text-white"
            : "bg-zinc-950/[0.06] text-zinc-950"
          : closedClass
      }`}
    >
      {label}
      <ChevronDown open={open} />
    </button>
  );
}

export function useProductsDropdown() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  return { open, setOpen, headerRef };
}
