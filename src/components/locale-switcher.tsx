"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeLabels, locales, type Locale } from "@/i18n/config";

export function LocaleSwitcher({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  const pathname = usePathname();
  const pathWithoutLocale = pathname.replace(/^\/[^/]+/, "") || "";

  if (compact) {
    return (
      <nav aria-label="Language" className="flex items-center gap-0.5">
        {locales.map((code) => (
          <Link
            key={code}
            href={`/${code}${pathWithoutLocale}`}
            className={`rounded px-1.5 py-1 text-[11px] font-medium uppercase tracking-wide transition-colors ${
              code === locale
                ? "text-white"
                : "text-white/40 hover:text-white/70"
            }`}
            aria-current={code === locale ? "page" : undefined}
          >
            {code}
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <nav
      aria-label="Language"
      className="flex flex-wrap items-center justify-end gap-1"
    >
      {locales.map((code) => (
        <Link
          key={code}
          href={`/${code}${pathWithoutLocale}`}
          className={`rounded-md px-2 py-1 text-xs transition-colors ${
            code === locale
              ? "bg-violet-500/20 text-violet-200"
              : "text-zinc-500 hover:bg-white/5 hover:text-zinc-300"
          }`}
          aria-current={code === locale ? "page" : undefined}
        >
          {localeLabels[code]}
        </Link>
      ))}
    </nav>
  );
}
