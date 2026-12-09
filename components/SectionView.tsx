import { cn } from "@/lib/cn";
import type { Part, Section as SectionData } from "@/lib/types";
import { Cols } from "./Cols";
import { Footnotes } from "./Footnotes";
import { Container, H2, H3, Lead, P, Section } from "./Layout";
import { RichText } from "./RichText";
import { SpecsView } from "./Specs";
import { SpecsToggle } from "./SpecsToggle";
import { Stats } from "./Stats";

function PartView({ part, dark }: { part: Part; dark: boolean }) {
  switch (part.type) {
    case "intro":
      return (
        <div className="text-center">
          <H2>{part.title}</H2>
          {part.lead && (
            <Lead center>
              <RichText text={part.lead} />
            </Lead>
          )}
        </div>
      );

    case "full":
      return (
        <div className="mt-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={part.image.src} alt={part.image.alt} className="w-full rounded-[6px]" />
        </div>
      );

    case "cols":
      return <Cols items={part.items} layout={part.layout} top={part.flush ? "none" : "default"} />;

    case "stats":
      return <Stats items={part.items} dark={dark} />;

    case "split": {
      const hasDetails = !!part.details?.length;
      return (
        <div className="grid grid-cols-2 items-center gap-14 max-[860px]:grid-cols-1 max-[860px]:gap-7">
          <div className={cn(part.reverse && "order-2 max-[860px]:order-none")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={part.image.src} alt={part.image.alt} className="w-full rounded-[6px]" />
          </div>
          <div>
            <H2>{part.title}</H2>
            {part.leads.map((lead, i) => {
              const last = i === part.leads.length - 1;
              return (
                <Lead key={i} className={cn(!last && "mb-3.5", last && hasDetails && "mb-[22px]")}>
                  <RichText text={lead} />
                </Lead>
              );
            })}
            {part.details?.map((d, i) => (
              <div key={d.title}>
                <H3>{d.title}</H3>
                <P className={cn(i < part.details!.length - 1 && "mb-4")}>
                  <RichText text={d.text} />
                </P>
              </div>
            ))}
            {part.features && <Cols items={part.features.items} layout={part.features.layout} top="tight" />}
          </div>
        </div>
      );
    }

    case "specs":
      return (
        <>
          <H2 className="text-center">{part.title}</H2>
          {part.variants.length > 1 ? (
            <SpecsToggle variants={part.variants} label={part.toggleLabel} />
          ) : (
            <SpecsView variant={part.variants[0]} />
          )}
          <Footnotes items={part.footnotes} disclaimer={part.disclaimer} />
        </>
      );
  }
}

export function SectionView({ section }: { section: SectionData }) {
  const tone = section.tone ?? "plain";
  return (
    <Section tone={tone}>
      <Container>
        {section.parts.map((part, i) => (
          <PartView key={i} part={part} dark={tone === "dark"} />
        ))}
      </Container>
    </Section>
  );
}
