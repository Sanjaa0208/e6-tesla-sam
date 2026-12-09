import type { Product } from "@/lib/types";
import { Container, H2, Section } from "./Layout";

/** Closing image banner at the bottom of each product page. */
export function EndBanner({ end }: { end: Product["end"] }) {
  return (
    <Section center pad={end.padTop ? "noBottom" : "none"}>
      <Container>
        <H2>{end.title}</H2>
        {end.subtitle && <p className="text-mute">{end.subtitle}</p>}
        <div className="mt-7">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={end.image.src} alt={end.image.alt} className="w-full rounded-[6px]" />
        </div>
      </Container>
    </Section>
  );
}
