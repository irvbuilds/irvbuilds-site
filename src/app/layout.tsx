import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

const pressStart = localFont({
  src: "../fonts/PressStart2P-Regular.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-press-start",
});

const vt323 = localFont({
  src: "../fonts/VT323-Regular.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-vt323",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title.text,
  description: site.description.text,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: site.title.text,
    description: site.description.text,
    // TODO(share image): add the 1200x630 og.png once designed (site.ogImage).
    ...(site.ogImage ? { images: [{ url: site.ogImage, width: 1200, height: 630 }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    site: site.xHandle,
    creator: site.xHandle,
    title: site.title.text,
    description: site.description.text,
  },
};

export const viewport = { colorScheme: "dark" as const };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${pressStart.variable} ${vt323.variable}`}>
      <body>{children}</body>
    </html>
  );
}
