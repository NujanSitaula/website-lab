"use client";

import type { Dictionary } from "@/i18n/get-dictionary";
import { ProcessSectionContent } from "./process-section-content";

export function EcosystemProcessSection({
  process,
}: {
  process: Dictionary["process"];
}) {
  return (
    <section data-nav-theme="light" className="bg-white">
      <ProcessSectionContent process={process} />
    </section>
  );
}
