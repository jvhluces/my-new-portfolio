import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Playfair_Display, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

// Space Grotesk for headings and body, JetBrains Mono for HUD labels and telemetry.
// The CSS variables are consumed in globals.css as var(--font-sans) / var(--font-mono).
const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Italic serif used for "I’m" and the role line in the hero.
const serif = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Janine Luces — Developer portfolio",
  description:
    "Developer story and projects by Janine Luces: web apps, Python tools and TypeScript interfaces, built in small testable steps.",
  openGraph: {
    title: "Janine Luces — Developer portfolio",
    description:
      "Web apps, Python tools and TypeScript interfaces from Janine Luces.",
    type: "website",
    images: ["/profile.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#12040A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable} smooth-scroll`}
      data-scroll-behavior="smooth"
    >
      <body className="hud-body">{children}</body>
    </html>
  );
}