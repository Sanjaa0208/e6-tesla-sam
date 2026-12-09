import { cn } from "@/lib/cn";
import type { HeroData } from "@/lib/types";
import { RichText } from "./RichText";

export function Hero({ hero }: { hero: HeroData }) {
  const light = hero.tone === "light";
  return (
    <header
      style={{ backgroundImage: `url('${hero.image}')` }}
      className={cn(
        "relative flex min-h-[80vh] flex-col items-center bg-black bg-cover bg-center bg-no-repeat px-6 pt-[12vh] pb-[8vh] text-center",
        "*:relative *:z-[1]",
        light
          ? "text-ink"
          : [
              "text-white",
              // top/bottom darkening overlay (not used on light heroes)
              "after:pointer-events-none after:absolute after:inset-0 after:content-['']",
              "after:bg-[linear-gradient(to_bottom,rgba(0,0,0,.25),rgba(0,0,0,0)_35%,rgba(0,0,0,0)_65%,rgba(0,0,0,.25))]",
            ],
      )}
    >
      <h1 className="text-[clamp(40px,5.2vw,96px)] leading-[1.05] font-medium tracking-[-0.02em]">{hero.title}</h1>

      {hero.sub && <p className="mt-[.5em] text-[clamp(16px,1.5vw,26px)] opacity-95">{hero.sub}</p>}

      {hero.price && (
        <p className="mt-auto text-[clamp(15px,1.2vw,20px)]">
          {hero.price.label} <b className="ml-1.5 text-[clamp(20px,1.9vw,32px)] font-medium">{hero.price.value}</b>
          <RichText text={`[^${hero.price.note}]`} />
        </p>
      )}

      {hero.badge && (
        <span
          className={cn(
            "mt-auto inline-block rounded-[4px] px-[1.1em] py-[.5em] text-[clamp(13px,1vw,17px)] backdrop-blur-[8px]",
            light ? "bg-black/[.08]" : "bg-white/[.18]",
          )}
        >
          {hero.badge}
        </span>
      )}
    </header>
  );
}
