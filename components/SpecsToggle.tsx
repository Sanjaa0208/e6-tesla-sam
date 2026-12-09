"use client";

import { useState } from "react";
import type { SpecVariant } from "@/lib/types";
import { Button } from "./Button";
import { SpecsView } from "./Specs";

/** The only interactive piece on the site: switch between spec variants (e.g. AWD / RWD). */
export function SpecsToggle({ variants, label }: { variants: SpecVariant[]; label?: string }) {
  const [active, setActive] = useState(variants[0].key);
  const current = variants.find((v) => v.key === active) ?? variants[0];

  return (
    <>
      <div className="text-center">
        <div
          role="group"
          aria-label={label}
          className="mt-5 mb-1 inline-flex overflow-hidden rounded-[4px] border border-line"
        >
          {variants.map((v) => (
            <Button key={v.key} pressed={v.key === active} onClick={() => setActive(v.key)}>
              {v.label}
            </Button>
          ))}
        </div>
      </div>
      <SpecsView variant={current} />
    </>
  );
}
