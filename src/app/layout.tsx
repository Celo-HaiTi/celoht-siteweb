import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SkipLink } from "@/components/SkipLink";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";
import { LocaleDocument } from "@/components/LocaleDocument";
import { SITE_URL } from "@/lib/constants";
import { absoluteSiteUrl } from "@/lib/seo";

const iconVersion = "20261231";
const absoluteIcon = (path: string, size?: string) => {
  const url = new URL(path, SITE_URL);
  if (size) return `${url.toString()}?v=${iconVersion}&s=${size}`;
  return `${url.toString()}?v=${iconVersion}`;
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "CeloHT",
  title: {
    default: "CeloHT — Building the Future of Digital Access",
    template: "%s | CeloHT",
  },
  description:
    "Celo-HaiTi (CeloHT) advances digital access through open technology, building practical tools for education, financial access, and community participation.",
  keywords: [
    "CeloHT",
    "Celo",
    "financial inclusion",
    "USDm",
    "Valora",
    "Haiti",
    "reforestation",
    "open source",
    "community governance",
  ],
  authors: [{ name: "CeloHT" }],
  manifest: absoluteIcon("/manifest.json"),
  openGraph: {
    type: "website",
    url: absoluteSiteUrl("/"),
    siteName: "CeloHT",
    title: "CeloHT — Building the Future of Digital Access",
    description:
      "Celo-HaiTi advances digital access through open technology, building practical tools for education, financial access, and community participation.",
    images: [
      {
        url: absoluteIcon("/celoht-logo.png", "512x512"),
        width: 512,
        height: 512,
        alt: "Official CeloHT logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CeloHT — Building the Future of Digital Access",
    description:
      "Celo-HaiTi advances digital access through open technology, building practical tools for education, financial access, and community participation.",
    images: [absoluteIcon("/celoht-logo.png", "512x512")],
  },
  icons: {
    icon: [
      {
        url: absoluteIcon("/favicon-32x32.png", "32x32"),
        type: "image/png",
        sizes: "32x32",
      },
      {
        url: absoluteIcon("/favicon-16x16.png", "16x16"),
        type: "image/png",
        sizes: "16x16",
      },
      {
        url: absoluteIcon("/favicon.ico"),
        type: "image/x-icon",
        sizes: "16x16 32x32 48x48 256x256",
      },
    ],
    apple: absoluteIcon("/apple-touch-icon.png", "180x180"),
    shortcut: absoluteIcon("/favicon-32x32.png", "32x32"),
  },
  alternates: { canonical: absoluteSiteUrl("/") },
};

export const viewport: Viewport = {
  themeColor: "#081225",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="bg-navy-950 font-body text-parchment-100 antialiased">
        <LocaleDocument />
        <SkipLink />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
