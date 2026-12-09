import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Segmented-control state; styled via aria-pressed. */
  pressed?: boolean;
};

/** The one button style used on the site (spec-variant segmented toggle). */
export function Button({ pressed, className, type = "button", ...props }: Props) {
  return (
    <button
      type={type}
      aria-pressed={pressed}
      className={cn(
        "cursor-pointer bg-canvas px-[22px] py-[9px] text-ink-2",
        "aria-pressed:bg-ink aria-pressed:text-white",
        className,
      )}
      {...props}
    />
  );
}
