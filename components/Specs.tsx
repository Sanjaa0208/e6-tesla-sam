import type { SpecVariant } from "@/lib/types";
import { RichText } from "./RichText";

/** Picture + grouped spec rows for one variant. Pure, so the client toggle can reuse it. */
export function SpecsView({ variant }: { variant: SpecVariant }) {
  return (
    <div className="mt-8 grid grid-cols-[1.1fr_1fr] items-start gap-14 max-[860px]:grid-cols-1 max-[860px]:gap-7">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={variant.image.src} alt={variant.image.alt} className="w-full rounded-[6px]" />
      </div>
      <div>
        {variant.groups.map((g) => (
          <div key={g.title} className="border-t border-line py-[18px] first:border-t-0 first:pt-0">
            <h4 className="mb-2.5 text-[12px] font-medium tracking-[.06em] text-mute uppercase">{g.title}</h4>
            <dl>
              {g.rows.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-5 py-[5px]">
                  <dt className="text-mute">
                    <RichText text={label} />
                  </dt>
                  <dd className="text-right font-medium text-ink">
                    <RichText text={value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
