import localFont from "next/font/local";

export const inter = localFont({
  src: "./type/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
export const spaceGrotesk = localFont({
  src: "./type/space.woff2",
  variable: "--font-space",
  weight: "300 700",
  display: "swap",
});
export const ibmMono = localFont({
  src: "./type/mono.woff2",
  variable: "--font-ibm-mono",
  weight: "400",
  preload: false,
  display: "swap",
});
