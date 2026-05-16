"use client";

import type { Dictionary } from "@/i18n/get-dictionary";
import { ProcessAssistIllustration } from "./process-assist-illustration";
import { ProcessDiscoverPanel } from "./process-discover-panel";
import { ProcessOrganizeIllustration } from "./process-organize-illustration";

export function ProcessWorkflowPanel({
  tabIndex,
  organizeIllustration,
  assistIllustration,
}: {
  tabIndex: number;
  organizeIllustration: Dictionary["process"]["organizeIllustration"];
  assistIllustration: Dictionary["process"]["assistIllustration"];
}) {
  if (tabIndex === 0) {
    return <ProcessDiscoverPanel />;
  }

  if (tabIndex === 1) {
    return <ProcessOrganizeIllustration content={organizeIllustration} />;
  }

  return <ProcessAssistIllustration content={assistIllustration} />;
}
