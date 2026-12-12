import "@/odyssey/screen.css";
import "@/odyssey/story.css";
import type { Metadata } from "next";
import { siteConfig } from "@/constants/site";
import { ibmMono, inter, spaceGrotesk } from "@/lib/fonts";
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Antarikhya–JEC · The Infinite Odyssey",
  description:
    "Explore the Space Forum of Jorhat Engineering College. Meet the 2026–27 team, follow our story since 2019 and visit the interactive Observatory.",
  keywords: siteConfig.keywords,
  icons: { icon: "/logos/antarikhya-mark.webp" },
  openGraph: {
    siteName: "Antarikhya–JEC",
    type: "website",
    images: [
      { url: "/odyssey/share.jpg", alt: "Antarikhya above Earth at sunrise" },
    ],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={
          inter.variable + " " + spaceGrotesk.variable + " " + ibmMono.variable
        }
      >
        {children}
      </body>
    </html>
  );
}
