import type { Dictionary } from "@/i18n/get-dictionary";

type AssistIllustrationContent = Dictionary["process"]["assistIllustration"];

export function ProcessAssistIllustration({
  content,
}: {
  content: AssistIllustrationContent;
}) {
  return (
    <div
      className="relative flex aspect-[6/5] w-full items-center justify-center bg-zinc-100 p-5 sm:min-h-[26rem] sm:p-8"
      aria-hidden
    >
      <div className="grid w-full max-w-lg gap-6 sm:grid-cols-[1.15fr_0.85fr] sm:gap-7">
        <div className="assist-chat-cycle flex min-h-[17rem] flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-[0_1px_0_rgba(0,0,0,0.03)]">
          <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-zinc-800 to-zinc-950 text-[11px] text-white shadow-sm">
                ✦
                <span className="assist-live-dot absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border-2 border-white bg-emerald-500" />
              </span>
              <div>
                <p className="text-sm font-semibold text-zinc-950">
                  {content.chatTitle}
                </p>
                <p className="text-[11px] text-zinc-400">
                  {content.chatSubtitle}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-emerald-700">
              {content.liveLabel}
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-3 px-4 py-4 sm:px-5 sm:py-5">
            <div className="assist-chat-user ml-auto max-w-[88%]">
              <p className="rounded-2xl rounded-br-md bg-zinc-950 px-3.5 py-2.5 text-sm leading-relaxed text-white sm:px-4">
                {content.userMessage}
              </p>
            </div>

            <div className="relative min-h-[8.75rem]">
              <div className="assist-chat-typing absolute inset-x-0 top-0 flex items-end gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-[10px] text-zinc-600">
                  ✦
                </span>
                <div className="rounded-2xl rounded-bl-md border border-zinc-100 bg-zinc-50 px-4 py-3">
                  <p className="mb-2 text-[11px] font-medium text-zinc-400">
                    {content.composingLabel}
                  </p>
                  <span className="flex items-center gap-1" aria-hidden>
                    <span className="assist-typing-dot h-1.5 w-1.5 rounded-full bg-zinc-400" />
                    <span className="assist-typing-dot h-1.5 w-1.5 rounded-full bg-zinc-400" />
                    <span className="assist-typing-dot h-1.5 w-1.5 rounded-full bg-zinc-400" />
                  </span>
                </div>
              </div>

              <div className="assist-chat-ai absolute inset-x-0 top-0 flex items-start gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-zinc-800 to-zinc-950 text-[10px] text-white">
                  ✦
                </span>
                <div className="min-w-0 flex-1 rounded-2xl rounded-bl-md border border-zinc-200/80 bg-gradient-to-b from-white to-zinc-50/80 px-3.5 py-3 shadow-sm sm:px-4">
                  <p className="mb-2 text-[11px] font-medium text-zinc-400">
                    {content.draftLabel}
                  </p>
                  <div className="space-y-1.5">
                    {content.draftLines.map((line) => (
                      <p
                        key={line}
                        className="assist-chat-line text-sm leading-relaxed text-zinc-700"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                  <div className="assist-chat-actions mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-zinc-950 px-3 py-1.5 text-xs font-medium text-white">
                      {content.approveLabel}
                    </span>
                    <span className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600">
                      {content.editLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-400">
            {content.eyebrow}
          </p>
          <p className="mt-1 text-sm font-semibold text-zinc-950 sm:text-base">
            {content.panelTitle}
          </p>

          <ul className="mt-5 divide-y divide-zinc-200/80 border-t border-zinc-200/80">
            {content.capabilities.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between gap-4 py-3 first:pt-4"
              >
                <span className="text-sm text-zinc-500">{item.label}</span>
                <span className="text-sm font-semibold text-zinc-950">
                  {item.value}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-5 flex items-center gap-2 text-xs text-zinc-500">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
            {content.strip}
          </p>
        </div>
      </div>
    </div>
  );
}
