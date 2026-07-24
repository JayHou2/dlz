import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rubber Works | Commercial Rubber Flooring Manufacturer",
  description: "Custom rubber mats and tiles for gyms, schools, studios, shooting ranges and building projects. Factory-direct and export-ready.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Rubber Works | Commercial Rubber Flooring",
    description: "Factory-direct rubber surfacing built for demanding spaces and shipped worldwide.",
    type: "website",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Rubber Works commercial rubber flooring" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rubber Works | Commercial Rubber Flooring",
    description: "Factory-direct rubber surfacing built for demanding spaces and shipped worldwide.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
