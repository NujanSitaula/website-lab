import "server-only";

import { notFound } from "next/navigation";
import type { Locale } from "./config";
import { isLocale } from "./config";

const dictionaries = {
  en: () => import("@/messages/en.json").then((m) => m.default),
  es: () => import("@/messages/es.json").then((m) => m.default),
  fr: () => import("@/messages/fr.json").then((m) => m.default),
  de: () => import("@/messages/de.json").then((m) => m.default),
  ja: () => import("@/messages/ja.json").then((m) => m.default),
  zh: () => import("@/messages/zh.json").then((m) => m.default),
} satisfies Record<Locale, () => Promise<Dictionary>>;

export type Dictionary = {
  metadata: {
    description: string;
  };
  nav: {
    products: string;
    discover: string;
    bookDemo: string;
  };
  productsMenu: {
    platform: {
      label: string;
      items: Array<{
        name: string;
        description: string;
        features: string[];
        href?: string;
        badge?: string;
      }>;
    };
    features: {
      label: string;
    };
    highlight: {
      title: string;
      cta: string;
    };
  };
  hero: {
    titleBrand: string;
    titleSuffix: string;
    subtitle: string;
    cta: string;
    discoverCta: string;
  };
  partners: string[];
  compare: {
    label: string;
    title: string;
    subtitle: string;
    otherTitle: string;
    neuroTitle: string;
    otherItems: string[];
    neuroItems: string[];
  };
  testimonials: {
    title: string;
    subtitle: string;
    prevLabel: string;
    nextLabel: string;
    items: Array<{
      quote: string;
      name: string;
      role: string;
      statValue: string;
      statLabel: string;
      imageAlt: string;
      imageSrc?: string;
    }>;
  };
  tools: {
    title: string;
    subtitle: string;
    cards: Array<{
      product: string;
      tabs: Array<{
        title: string;
        description: string;
      }>;
    }>;
  };
  process: {
    label: string;
    title: string;
    tabs: string[];
    cta: string;
    trust: string;
    organizeIllustration: {
      startLabel: string;
      startTitle: string;
      steps: string[];
      decision: string;
      yesLabel: string;
      yesAction: string;
      noLabel: string;
      noAction: string;
    };
    assistIllustration: {
      chatTitle: string;
      chatSubtitle: string;
      liveLabel: string;
      userMessage: string;
      composingLabel: string;
      draftLabel: string;
      draftLines: string[];
      approveLabel: string;
      editLabel: string;
      eyebrow: string;
      panelTitle: string;
      strip: string;
      capabilities: Array<{
        label: string;
        value: string;
      }>;
    };
    steps: Array<{
      step: string;
      title: string;
      description: string;
      visualLabels: string[];
    }>;
  };
  footer: {
    ctaLabel: string;
    ctaTitle: string;
    ctaDescription: string;
    primaryCta: string;
    secondaryCta: string;
    primaryCtaPath: string;
    secondaryCtaPath: string;
    pagesLabel: string;
    legalLabel: string;
    pages: Array<{ label: string; path: string }>;
    legal: Array<{ label: string; path: string }>;
    copyright: string;
    social: {
      facebook: string;
      x: string;
      linkedin: string;
    };
    socialLabels: {
      facebook: string;
      x: string;
      linkedin: string;
    };
  };
};

export async function getDictionary(locale: string): Promise<Dictionary> {
  if (!isLocale(locale)) {
    notFound();
  }

  return dictionaries[locale]();
}
