import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_TITLE } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: SITE_TITLE, template: "%s – Model Y" },
  referrer: "no-referrer", // Tesla's CDN images are hotlinked
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="mn">
      <body className="bg-canvas font-sans text-[14px] leading-[1.6] text-ink antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
