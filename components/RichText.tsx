import { Fragment } from "react";

/** Renders "[^2]" as <sup>2</sup> and "\n" as <br>. Pure data in, no raw HTML. */
export function RichText({ text }: { text: string }) {
  const tokens = text.split(/(\[\^[^\]]+\]|\n)/);
  return (
    <>
      {tokens.map((t, i) => {
        if (t === "\n") return <br key={i} />;
        const m = /^\[\^([^\]]+)\]$/.exec(t);
        if (m) return <sup key={i}>{m[1]}</sup>;
        return <Fragment key={i}>{t}</Fragment>;
      })}
    </>
  );
}
