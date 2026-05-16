"use client";

import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import {
  ProductsMegaMenu,
  ProductsNavItem,
  useProductsDropdown,
  useProductsMenuAnimation,
} from "@/components/hero/products-dropdown";
import { useNavbarTheme } from "./use-navbar-theme";

const DARK_LOGO = "/Dark%20Logo%20Neuro%20Labs.svg";
const WHITE_LOGO = "/White%20Logo%20Neuro%20Labs.svg";

function AdaptiveLogo({ dark }: { dark: boolean }) {
  return (
    <span className="relative block h-10 w-[160px] sm:h-11 sm:w-[176px]">
      <span className="sr-only">NeuroLabs</span>
      <Image
        src={WHITE_LOGO}
        alt=""
        aria-hidden
        fill
        unoptimized
        sizes="176px"
        className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-300 ${
          dark ? "opacity-100" : "opacity-0"
        }`}
      />
      <Image
        src={DARK_LOGO}
        alt=""
        aria-hidden
        fill
        unoptimized
        sizes="176px"
        className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-300 ${
          dark ? "opacity-0" : "opacity-100"
        }`}
      />
    </span>
  );
}

export function AdaptiveNavbar({
  locale,
  nav,
  productsMenu,
}: {
  locale: Locale;
  nav: Dictionary["nav"];
  productsMenu: Dictionary["productsMenu"];
}) {
  const { open, setOpen, headerRef } = useProductsDropdown();
  const { mounted, visible } = useProductsMenuAnimation(open);
  const { theme, isScrolled } = useNavbarTheme();
  const isDarkTheme = theme === "dark";
  const showGlass = isScrolled || open;

  const foregroundClass = isDarkTheme ? "text-white" : "text-zinc-950";
  const mutedLinkClass = isDarkTheme
    ? "text-white/78 hover:text-white"
    : "text-zinc-700 hover:text-zinc-950";
  const glassClass = showGlass
    ? isDarkTheme
      ? "border-white/[0.08] bg-[#030712]/72 backdrop-blur-md"
      : "border-zinc-950/[0.08] bg-white/72 backdrop-blur-md"
    : "border-transparent bg-transparent backdrop-blur-0";
  const ctaClass = "bg-blue-600 text-white hover:bg-blue-500";

  return (
    <div ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      <header
        data-adaptive-navbar
        data-nav-active-theme={theme}
        className={`w-full border-b px-6 py-3 transition-[background-color,border-color,backdrop-filter,color,opacity] duration-300 sm:px-10 lg:px-14 ${foregroundClass} ${glassClass}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8">
          <Link
            href={`/${locale}`}
            aria-label="NeuroLabs home"
            className="shrink-0 transition-[color,opacity] duration-300 hover:opacity-90"
            onClick={() => setOpen(false)}
          >
            <AdaptiveLogo dark={isDarkTheme} />
          </Link>

          <nav className="hidden items-center gap-10 md:flex">
            <ProductsNavItem
              label={nav.products}
              open={open}
              theme={theme}
              onOpenChange={setOpen}
            />
            <button
              type="button"
              className={`text-base transition-colors duration-300 ${mutedLinkClass}`}
              onClick={() => setOpen(false)}
            >
              {nav.discover}
            </button>
          </nav>

          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-[background-color,color,box-shadow,opacity] duration-300 sm:px-5 sm:text-base ${ctaClass}`}
              onClick={() => setOpen(false)}
            >
              {nav.bookDemo}
            </button>
          </div>
        </div>
      </header>

      {mounted && (
        <div className="pointer-events-none absolute inset-x-0 top-full px-6 pt-2 sm:px-10 lg:px-14">
          <div className="pointer-events-auto mx-auto max-w-7xl">
            <ProductsMegaMenu
              menu={productsMenu}
              theme={theme}
              visible={visible}
              onClose={() => setOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
