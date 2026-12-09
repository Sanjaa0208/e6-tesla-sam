import { footerParagraphs } from "@/data/site";
import { Container } from "./Layout";

export function Footer() {
  return (
    <footer className="bg-soft pt-12 pb-16 text-[12px] text-mute">
      <Container>
        {footerParagraphs.map((p, i) => (
          <p key={i} className="mb-3 max-w-[900px] text-[12px] text-mute">
            {p.strong ? <strong className="font-medium text-ink-2">{p.text}</strong> : p.text}
          </p>
        ))}
      </Container>
    </footer>
  );
}
