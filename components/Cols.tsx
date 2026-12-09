import { cn } from "@/lib/cn";
import type { ColItem, ColsLayout } from "@/lib/types";
import { H3, P } from "./Layout";
import { RichText } from "./RichText";

const LAYOUT: Record<ColsLayout, string> = {
  auto: "grid-cols-[repeat(auto-fit,minmax(240px,1fr))]",
  two: "grid-cols-[repeat(auto-fit,minmax(320px,1fr))]",
  narrow: "grid-cols-[repeat(auto-fit,minmax(200px,1fr))]",
  single: "grid-cols-[1fr]",
};

/** `.cols` — responsive feature grid. `top` sets the gap above it. */
export function Cols({
  items,
  layout = "auto",
  top = "default",
}: {
  items: ColItem[];
  layout?: ColsLayout;
  top?: "default" | "tight" | "none";
}) {
  return (
    <div className={cn("grid gap-9", LAYOUT[layout], top === "default" ? "mt-10" : top === "tight" ? "mt-7" : "mt-0")}>
      {items.map((item, i) => (
        <div key={i}>
          {item.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.image.src}
              alt={item.image.alt}
              className={cn(
                "w-full rounded-[6px] object-cover",
                item.image.ratio === "16/9" ? "aspect-[16/9]" : "aspect-[16/10]",
                item.title && (item.image.gap === "lg" ? "mb-[18px]" : "mb-4"),
              )}
            />
          )}
          {item.title && <H3 variant="cols">{item.title}</H3>}
          {item.text && (
            <P>
              <RichText text={item.text} />
            </P>
          )}
        </div>
      ))}
    </div>
  );
}
