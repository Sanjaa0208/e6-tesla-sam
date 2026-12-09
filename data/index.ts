import type { Img, Product } from "@/lib/types";
import { img } from "@/lib/assets";
import { modelY } from "./model-y";
import { modelYL } from "./model-y-l";
import { modelYPerformance } from "./performance";
import { modelYPremium } from "./premium";

/** Order = lineup order on the home page and in the navbar. */
export const products: Product[] = [modelYPremium, modelYL, modelYPerformance, modelY];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Lineup cards on the home page (blurb differs from the product page badge). */
export const lineup: Array<{ slug: string; image: Img; text: string }> = [
  {
    slug: "premium",
    image: { src: img("Model-Y-Toggle-Premium-Desktop-NA.jpg"), alt: "Model Y Premium" },
    text: "Жилийн 2.99% хүү (APR) боломжтой",
  },
  {
    slug: "model-y-l",
    image: { src: img("Model-Y-L-Toggle-Desktop.jpg"), alt: "Model Y L Premium" },
    text: "Урт баазтай · Эхлэх үнэ $63,990[^1]",
  },
  {
    slug: "performance",
    image: { src: img("Model-Y-Toggle-Performance-Desktop-NA.jpg"), alt: "Model Y Performance" },
    text: "Жилийн 3.99% хүү (APR) боломжтой",
  },
  {
    slug: "model-y",
    image: { src: img("Model-Y-Toggle-Standard-Desktop-NA-v2.jpg"), alt: "Model Y" },
    text: "Жилийн 2.99% хүү (APR) боломжтой",
  },
];

export const meetCards: Array<{ title: string; image: Img }> = [
  { title: "Аюулгүй байдал", image: { src: img("Model-Y-Meet-Carousel-Safety-All-Devices-Dark.jpg"), alt: "Аюулгүй байдал" } },
  { title: "Тохь тух", image: { src: img("Model-Y-Meet-Carousel-Slide-2-Desktop.png"), alt: "Тохь тух" } },
  {
    title: "Full Self-Driving (Supervised)",
    image: { src: img("Landing-Carousel-FSD-All-Devices-Global.jpg"), alt: "Full Self-Driving (Supervised)" },
  },
  { title: "Баталгаа", image: { src: img("Model-Y-Meet-Carousel-Slide-Warranty-All-Devices.jpg"), alt: "Баталгаа" } },
  { title: "Ашиглалт", image: { src: img("Model-Y-Meet-Carousel-Utility-All-Devices-Dark.jpg"), alt: "Ашиглалт" } },
  { title: "Зугаа цэнгэл", image: { src: img("Model-Y-Meet-Carousel-Slide-3-Desktop.png"), alt: "Зугаа цэнгэл" } },
];
