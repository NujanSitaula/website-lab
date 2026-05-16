import type { Dictionary } from "@/i18n/get-dictionary";

type OrganizeIllustrationContent =
  Dictionary["process"]["organizeIllustration"];

function WorkflowConnector({ className = "h-2.5" }: { className?: string }) {
  return (
    <div className={`${className} w-px shrink-0 bg-zinc-300`} aria-hidden />
  );
}

function WorkflowCard({
  children,
  header,
  compact,
}: {
  children: string;
  header?: string;
  compact?: boolean;
}) {
  if (header) {
    return (
      <div className="w-full max-w-[13.75rem] overflow-hidden rounded-lg bg-white text-center shadow-[0_2px_16px_rgba(15,23,42,0.08)]">
        <div className="bg-zinc-950 px-3 py-1.5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white">
            {header}
          </p>
        </div>
        <p className="px-4 py-3 text-xs leading-snug text-zinc-700 sm:text-[13px]">
          {children}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`w-full rounded-lg bg-white text-center shadow-[0_2px_16px_rgba(15,23,42,0.08)] ${
        compact ? "max-w-[5.75rem] px-2.5 py-2" : "max-w-[13.75rem] px-4 py-2.5"
      }`}
    >
      <p
        className={`leading-snug text-zinc-700 ${
          compact ? "text-[10px] font-medium" : "text-xs sm:text-[13px]"
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function OrganizeWorkflowBackground() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full text-zinc-400/25"
      viewBox="0 0 400 520"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <ellipse cx="200" cy="260" rx="190" ry="170" stroke="currentColor" strokeWidth="0.8" />
      <ellipse cx="200" cy="260" rx="150" ry="135" stroke="currentColor" strokeWidth="0.8" />
      <ellipse cx="200" cy="260" rx="110" ry="100" stroke="currentColor" strokeWidth="0.8" />
      <ellipse cx="200" cy="260" rx="70" ry="64" stroke="currentColor" strokeWidth="0.8" />
      <path
        d="M30 100 C130 60, 270 70, 370 120 M20 300 C120 350, 280 330, 380 280 M60 430 C150 390, 250 450, 340 410"
        stroke="currentColor"
        strokeWidth="0.65"
      />
    </svg>
  );
}

function BranchConnector() {
  return (
    <svg
      className="mb-1 h-7 w-full max-w-[13.75rem] text-zinc-300"
      viewBox="0 0 220 28"
      fill="none"
      aria-hidden
    >
      <path
        d="M110 0V10M110 10H28M110 10H192M28 10V28M192 10V28"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ProcessOrganizeIllustration({
  content,
}: {
  content: OrganizeIllustrationContent;
}) {
  return (
    <div
      className="relative flex aspect-[6/5] w-full items-center justify-center overflow-hidden bg-[#ebebed] sm:min-h-[26rem]"
      aria-hidden
    >
      <OrganizeWorkflowBackground />

      <div className="relative z-10 flex w-full scale-[0.92] flex-col items-center px-3 py-4 sm:scale-100 sm:px-4 sm:py-5">
        <WorkflowCard header={content.startLabel}>{content.startTitle}</WorkflowCard>

        <WorkflowConnector />

        {content.steps.map((step) => (
          <div key={step} className="flex flex-col items-center">
            <WorkflowCard>{step}</WorkflowCard>
            <WorkflowConnector />
          </div>
        ))}

        <WorkflowCard>{content.decision}</WorkflowCard>

        <WorkflowConnector className="h-2" />

        <BranchConnector />

        <div className="flex w-full max-w-[13.75rem] justify-between gap-2">
          <div className="flex flex-col items-center">
            <p className="mb-1.5 text-[10px] font-medium text-zinc-500">
              {content.yesLabel}
            </p>
            <WorkflowCard compact>{content.yesAction}</WorkflowCard>
          </div>

          <div className="flex flex-col items-center">
            <p className="mb-1.5 text-[10px] font-medium text-zinc-500">
              {content.noLabel}
            </p>
            <WorkflowCard compact>{content.noAction}</WorkflowCard>
          </div>
        </div>
      </div>
    </div>
  );
}
