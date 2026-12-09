import { cn } from "@/lib/cn";
import type { Stat } from "@/lib/types";
import { RichText } from "./RichText";

export function Stats({ items, dark }: { items: Stat[]; dark?: boolean }) {
  return (
    <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-6 text-center">
      {items.map((s) => (
        <div key={s.label}>
          <b className="block text-[clamp(40px,5vw,56px)] leading-none font-medium">
            {s.value}
            <small className="ml-1 text-[.38em] font-medium">{s.unit}</small>
          </b>
          <span className={cn("mt-2.5 block text-[13px]", dark ? "text-white opacity-75" : "text-mute")}>
            <RichText text={s.label} />
          </span>
        </div>
      ))}
    </div>
  );
}
