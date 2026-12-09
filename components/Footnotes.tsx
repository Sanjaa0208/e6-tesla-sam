import { cn } from "@/lib/cn";
import type { Footnote } from "@/lib/types";
import { RichText } from "./RichText";

const NOTE = "mb-1.5 text-[12px] text-mute";

/** `.fn` — numbered footnotes plus an optional unnumbered disclaimer. */
export function Footnotes({
  items,
  disclaimer,
  className,
}: {
  items: Footnote[];
  disclaimer?: string;
  className?: string;
}) {
  return (
    <div className={cn("mt-10 max-w-[900px] text-[12px] text-mute", className)}>
      {items.map((f) => (
        <p key={f.n} className={NOTE}>
          <sup>{f.n}</sup> <RichText text={f.text} />
        </p>
      ))}
      {disclaimer && <p className={NOTE}>{disclaimer}</p>}
    </div>
  );
}
