import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { DARK_LOGO } from "@/components/brand/logos";
import {
  CinematicGridOverlay,
  HeroBackground,
} from "@/components/hero/hero-background";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

type FooterContent = Dictionary["footer"];
type FooterLink = FooterContent["pages"][number];

function FooterLinkRow({
  label,
  links,
  locale,
}: {
  label: string;
  links: FooterLink[];
  locale: Locale;
}) {
  return (
    <div className="grid grid-cols-1 items-center gap-4 py-5 sm:grid-cols-[minmax(4.5rem,auto)_1fr_auto] sm:gap-x-8 sm:py-6">
      <p className="text-sm text-white/45">{label}</p>
      <div className="hidden h-px bg-white/[0.08] sm:block" aria-hidden />
      <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 sm:justify-end">
        {links.map((link) => (
          <Link
            key={link.path}
            href={`/${locale}${link.path}`}
            className="text-sm text-white/72 transition-colors hover:text-white"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-white/70 transition-colors hover:border-white/25 hover:text-white"
    >
      {children}
    </a>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.84v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.062 2.062 0 0 1 2.063-2.063 2.062 2.062 0 0 1 2.063 2.063 2.062 2.062 0 0 1-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function SiteFooter({
  locale,
  footer,
}: {
  locale: Locale;
  footer: FooterContent;
}) {
  const year = new Date().getFullYear();

  return (
    <footer
      data-nav-theme="dark"
      className="relative isolate overflow-hidden bg-[#030712] text-white"
    >
      <HeroBackground tone="dark" />
      <CinematicGridOverlay className="z-[1]" />

      <div
        id="contact"
        className="relative z-10 mx-auto max-w-6xl px-6 pb-10 pt-16 sm:px-10 sm:pb-12 sm:pt-20 lg:pt-24"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-white/45 uppercase">
            {footer.ctaLabel}
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            {footer.ctaTitle}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/58 sm:text-lg">
            {footer.ctaDescription}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/${locale}${footer.primaryCtaPath}`}
              className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-white/90"
            >
              {footer.primaryCta}
            </Link>
            <Link
              href={`/${locale}${footer.secondaryCtaPath}`}
              className="inline-flex items-center justify-center rounded-md border border-white/14 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/25 hover:bg-white/[0.08]"
            >
              {footer.secondaryCta}
            </Link>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <FooterLinkRow label={footer.pagesLabel} links={footer.pages} locale={locale} />
          <FooterLinkRow label={footer.legalLabel} links={footer.legal} locale={locale} />
        </div>

        <div className="mt-10 flex flex-col items-center gap-6 border-t border-white/[0.08] pt-8 text-center">
          <Link
            href={`/${locale}`}
            className="inline-flex shrink-0 transition-opacity hover:opacity-90"
          >
            <Image
              src={DARK_LOGO}
              alt="Neuro Labs"
              width={148}
              height={32}
              unoptimized
              className="h-8 w-auto brightness-0 invert"
            />
          </Link>
          <p className="max-w-xl text-sm text-white/45">
            {footer.copyright.replace("{year}", String(year))}
          </p>

          <div className="flex items-center justify-center gap-2">
            <SocialIcon href={footer.social.facebook} label={footer.socialLabels.facebook}>
              <FacebookIcon />
            </SocialIcon>
            <SocialIcon href={footer.social.x} label={footer.socialLabels.x}>
              <XIcon />
            </SocialIcon>
            <SocialIcon href={footer.social.linkedin} label={footer.socialLabels.linkedin}>
              <LinkedInIcon />
            </SocialIcon>
          </div>
        </div>
      </div>
    </footer>
  );
}
