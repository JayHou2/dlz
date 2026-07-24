import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://rubber-works-global.jayhou831143.chatgpt.site"),
  title: "Pengjie Rubber | Custom Rubber Flooring Manufacturer",
  description: "Pengjie Rubber Co., Ltd. manufactures customizable rubber rolls, mats, tiles and interlocking flooring for global commercial projects.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Pengjie Rubber | Custom Rubber Flooring",
    description: "Factory-direct rubber surfacing built for demanding spaces and shipped worldwide.",
    type: "website",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Rubber Works commercial rubber flooring" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pengjie Rubber | Custom Rubber Flooring",
    description: "Factory-direct rubber surfacing built for demanding spaces and shipped worldwide.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
