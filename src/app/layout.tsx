import "./globals.css";

import { Metadata } from "next";

import {
  inter,
  spaceGrotesk,
  ibmMono,
} from "@/lib/fonts";

import SmoothScroll from "@/providers/smooth-scroll";

import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: siteConfig.title,

  description: siteConfig.description,

  keywords: siteConfig.keywords,

  metadataBase: new URL(siteConfig.url),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body
        className={`
        ${inter.variable}
        ${spaceGrotesk.variable}
        ${ibmMono.variable}
        antialiased
      `}
      >
        <SmoothScroll>

          {children}

        </SmoothScroll>
      </body>
    </html>
  );
}
