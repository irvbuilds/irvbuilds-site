import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    site: site.xHandle,
    creator: site.xHandle,
    title: site.title,
    description: site.description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }> ) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
