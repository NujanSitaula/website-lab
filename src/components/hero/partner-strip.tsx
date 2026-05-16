export function PartnerStrip({ partners }: { partners: string[] }) {
  return (
    <div className="relative z-10 w-full border-t border-white/[0.06] px-6 py-8 sm:px-10 lg:px-14">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {partners.map((name) => (
          <span
            key={name}
            className="select-none text-sm font-semibold tracking-wide text-white/35 transition-colors hover:text-white/50"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
