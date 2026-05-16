import Image from "next/image";

const HERO_BACKGROUND_IMAGE = "/8JwCpYZqtAGXFuwcoQydgn88ctQ.avif";

export type HeroBackgroundTone = "hero" | "dark";

function resolveTone(tone: HeroBackgroundTone | "footer"): HeroBackgroundTone {
  return tone === "hero" ? "hero" : "dark";
}

export function HeroBackground({
  tone = "hero",
}: {
  tone?: HeroBackgroundTone | "footer";
}) {
  const resolved = resolveTone(tone);
  const isDark = resolved === "dark";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <Image
        src={HERO_BACKGROUND_IMAGE}
        alt=""
        fill
        priority={!isDark}
        quality={90}
        className={`object-cover ${isDark ? "object-[center_22%]" : "object-center"}`}
        sizes="100vw"
      />
      <div className={`absolute inset-0 ${isDark ? "bg-[#030712]/45" : "bg-[#030712]/10"}`} />
      {isDark ? (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_78%_12%,rgba(59,130,246,0.32),transparent_58%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_50%_100%,rgba(3,7,18,0.5),transparent_55%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/30 via-[#030712]/55 to-[#030712]" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_38%,rgba(30,50,90,0.18),transparent_65%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_50%,transparent_45%,rgba(3,7,18,0.45)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/25 via-transparent to-[#030712]/55" />
        </>
      )}
    </div>
  );
}

export function CinematicGridOverlay({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:calc(100%/6)_100%] sm:bg-[size:calc(100%/12)_100%] ${className}`}
    />
  );
}
