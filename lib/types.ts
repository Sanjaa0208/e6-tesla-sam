/**
 * Content model. Text fields use a tiny inline markup (see RichText):
 *   "[^2]" → <sup>2</sup>      "\n" → <br>
 */

export type Img = { src: string; alt: string };

export type Tone = "plain" | "soft" | "dark";

export type ColsLayout = "auto" | "two" | "narrow" | "single";

export type ColItem = {
  title?: string;
  text?: string;
  image?: Img & { ratio?: "16/9"; gap?: "lg" };
};

export type Stat = { value: string; unit: string; label: string };

export type SpecGroup = { title: string; rows: Array<[label: string, value: string]> };

export type SpecVariant = {
  key: string;
  /** Toggle button label (only needed when a product has several variants). */
  label?: string;
  image: Img;
  groups: SpecGroup[];
};

export type Footnote = { n: number; text: string };

export type Part =
  | { type: "intro"; title: string; lead?: string }
  | { type: "full"; image: Img }
  | { type: "cols"; items: ColItem[]; layout?: ColsLayout; flush?: boolean }
  | {
      type: "split";
      image: Img;
      reverse?: boolean;
      title: string;
      leads: string[];
      details?: Array<{ title: string; text: string }>;
      features?: { items: ColItem[]; layout: ColsLayout };
    }
  | { type: "stats"; items: Stat[] }
  | {
      type: "specs";
      title: string;
      toggleLabel?: string;
      variants: SpecVariant[];
      footnotes: Footnote[];
      disclaimer: string;
    };

export type Section = { tone?: Tone; parts: Part[] };

export type HeroData = {
  title: string;
  image: string;
  tone: "light" | "dark";
  sub?: string;
  price?: { label: string; value: string; note: string };
  badge?: string;
};

export type Product = {
  slug: string;
  /** Short name used in navigation and the lineup. */
  name: string;
  hero: HeroData;
  sections: Section[];
  /** Closing banner. `padTop` keeps the normal top padding (Premium only); otherwise 0. */
  end: { title: string; subtitle?: string; image: Img; padTop?: boolean };
};
