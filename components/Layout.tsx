import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/types";

/** `.wrap` — centred 1200px column. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto max-w-[1200px] px-6", className)}>{children}</div>;
}

const TONE: Record<Tone, string> = {
  plain: "",
  soft: "bg-soft",
  // Dark band: paragraphs go white at 85% (original `.band.dark p`).
  dark: "bg-black text-white [&_p]:text-white [&_p]:opacity-[.85]",
};

const PAD = {
  full: "py-22 max-[860px]:py-15",
  noBottom: "pt-22 max-[860px]:pt-15",
  none: "",
} as const;

/** `.band` — a full-width section with vertical rhythm and a background tone. */
export function Section({
  tone = "plain",
  pad = "full",
  center,
  children,
}: {
  tone?: Tone;
  pad?: keyof typeof PAD;
  center?: boolean;
  children: ReactNode;
}) {
  return <section className={cn(PAD[pad], TONE[tone], center && "text-center")}>{children}</section>;
}

export function H2({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "mb-4 text-[clamp(26px,3.8vw,38px)] leading-[1.2] font-medium tracking-[-0.01em]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

const H3_VARIANT = {
  default: "mb-1.5 text-[17px]",
  cols: "mb-2 text-[17px]", // `.cols h3`
  card: "mb-1.5 text-[18px]", // `.card .t h3`
} as const;

export function H3({
  children,
  variant = "default",
}: {
  children: ReactNode;
  variant?: keyof typeof H3_VARIANT;
}) {
  return <h3 className={cn("leading-[1.2] font-medium tracking-[-0.01em]", H3_VARIANT[variant])}>{children}</h3>;
}

/** `.lead` paragraph. */
export function Lead({
  children,
  center,
  className,
}: {
  children: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return <p className={cn("max-w-[760px] text-[16px] text-ink-2", center && "mx-auto", className)}>{children}</p>;
}

/** Plain body paragraph. */
export function P({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-ink-2", className)}>{children}</p>;
}
