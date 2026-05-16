"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { HOSPITAL_WORKFLOW_CHAOS } from "./workflow-items";

const PROCESS_WORKFLOW_IMAGE = "/process-workflow-chaos.png";

export function ProcessDiscoverPanel() {
  const items = [...HOSPITAL_WORKFLOW_CHAOS];
  const tripled = [...items, ...items, ...items];

  return (
    <div
      className="relative aspect-[6/5] w-full overflow-hidden bg-[#f5f6f8] sm:min-h-[26rem]"
      aria-hidden
    >
      <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
        <Image
          src={PROCESS_WORKFLOW_IMAGE}
          alt=""
          fill
          className="object-cover object-left"
          sizes="(max-width: 1024px) 50vw, 25vw"
        />
      </div>

      <div className="absolute inset-y-0 right-0 w-1/2 bg-[#f5f6f8]" />

      <div className="absolute left-1/2 top-1/2 z-0 w-[68%] -translate-y-1/2 overflow-hidden py-3">
        <div
          className="factory-marquee-track flex w-max gap-3 px-4 motion-reduce:flex-wrap motion-reduce:justify-center"
          style={{ "--marquee-dur": "40s" } as CSSProperties}
        >
          {tripled.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="shrink-0 whitespace-nowrap rounded-md border border-zinc-200/80 bg-white px-5 py-3 text-sm font-medium text-zinc-500 shadow-[0_10px_24px_rgba(15,23,42,0.08)]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
