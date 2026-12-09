import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Img } from "@/lib/types";
import { H3 } from "./Layout";
import { RichText } from "./RichText";

export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">{children}</div>;
}

type CardProps = {
  image: Img;
  title: string;
  text?: string;
  /** Card image proportions: 16/10 (lineup) or 4/5 (meet). */
  ratio?: "wide" | "tall";
  href?: string;
};

export function Card({ image, title, text, ratio = "wide", href }: CardProps) {
  const body = (
    <div className="overflow-hidden rounded-[6px] bg-canvas text-left shadow-[0_1px_3px_rgba(0,0,0,.08)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt}
        className={cn("w-full object-cover", ratio === "tall" ? "aspect-[4/5]" : "aspect-[16/10]")}
      />
      <div className="px-5 pt-[18px] pb-[22px]">
        <H3 variant="card">{title}</H3>
        {text && (
          <p className="text-[13px] text-mute">
            <RichText text={text} />
          </p>
        )}
      </div>
    </div>
  );
  return href ? (
    <Link href={href} className="block">
      {body}
    </Link>
  ) : (
    body
  );
}
