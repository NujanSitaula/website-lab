"use client";

const ACCENTS = [
  { bar: "bg-blue-500", button: "bg-blue-600", soft: "bg-blue-50 text-blue-700" },
  { bar: "bg-slate-500", button: "bg-slate-800", soft: "bg-slate-100 text-slate-700" },
  { bar: "bg-cyan-600", button: "bg-cyan-700", soft: "bg-cyan-50 text-cyan-800" },
  { bar: "bg-zinc-500", button: "bg-zinc-900", soft: "bg-zinc-100 text-zinc-700" },
] as const;

export function ProductMockup({
  product,
  tabTitle,
  cardIndex,
  tabIndex,
}: {
  product: string;
  tabTitle: string;
  cardIndex: number;
  tabIndex: number;
}) {
  const accent = ACCENTS[cardIndex % ACCENTS.length];

  return (
    <div
      key={`${product}-${tabIndex}`}
      className="relative h-full min-h-[360px] motion-safe:animate-[feature-fade_260ms_ease-out]"
    >
      <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4 sm:px-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
            Today
          </p>
          <p className="mt-0.5 text-sm font-semibold text-zinc-900">{product}</p>
        </div>
        <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${accent.soft}`}>
          {tabTitle}
        </span>
      </div>

      <div className="space-y-3 px-5 py-4 sm:px-6">
        <MockRow accent={accent.bar} primary="Morning rounds · Ward 4B" meta="2h 15m" />
        <MockRow accent={accent.bar} primary="Consult · Patient chart" meta="45m" faded />
        <MockRow accent={accent.bar} primary="Follow-up notes" meta="30m" faded />
      </div>

      <div className="absolute inset-x-6 top-[45%] -translate-y-1/2">
        <div className="rounded-xl border border-zinc-200/80 bg-white p-4 shadow-[0_24px_58px_rgba(15,23,42,0.14)]">
          <div className="flex flex-wrap items-center gap-2">
            <div className="min-w-36 flex-1 rounded-lg bg-zinc-50 px-4 py-3 text-sm text-zinc-400">
              Add clinical note…
            </div>
            <span className="rounded-lg border border-zinc-200 px-3.5 py-3 text-xs text-zinc-500">
              + Template
            </span>
            <span className="rounded-lg bg-zinc-100 px-3.5 py-3 text-xs font-medium text-zinc-600">
              00:00
            </span>
            <button
              type="button"
              className={`rounded-lg px-5 py-3 text-xs font-semibold text-white ${accent.button}`}
            >
              START
            </button>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-6 bottom-6 space-y-2 opacity-55">
        <p className="text-xs font-medium text-zinc-400">Yesterday</p>
        <div className="h-9 rounded-lg bg-zinc-100" />
        <div className="h-9 rounded-lg bg-zinc-100/80" />
      </div>
    </div>
  );
}

function MockRow({
  accent,
  primary,
  meta,
  faded,
}: {
  accent: string;
  primary: string;
  meta: string;
  faded?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-lg border border-zinc-100 bg-zinc-50/80 px-3 py-2.5 ${faded ? "opacity-60" : ""}`}
    >
      <span className={`h-8 w-1 rounded-sm ${accent}`} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-zinc-800">{primary}</p>
      </div>
      <span className="text-xs text-zinc-500">{meta}</span>
    </div>
  );
}
