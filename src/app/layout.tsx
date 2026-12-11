import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

// Google Fonts folded "Big Shoulders Display" into this family's opsz axis; see .font-display in globals.css.
const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-big-shoulders",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} | Oak-smoked barbecue in Sacramento`,
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    images: ["/images/hero-pit-ribs.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bigShoulders.variable} ${bricolage.variable} ${plexMono.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
