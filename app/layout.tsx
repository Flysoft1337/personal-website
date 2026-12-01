import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#090b10",
};

const description = "我主要用 TypeScript 做 Web 全栈开发，也写 Windows 工具。";

export const metadata: Metadata = {
  title: "Flysoft — Full-Stack Developer",
  description,
  keywords: ["Flysoft", "Full-Stack", "TypeScript", "Next.js", "Developer"],
  authors: [{ name: "Flysoft", url: "https://flysoft.top" }],
  creator: "Flysoft",
  metadataBase: new URL("https://flysoft.top"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://flysoft.top",
    title: "Flysoft — Full-Stack Developer",
    description,
    siteName: "Flysoft",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Flysoft — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flysoft — Full-Stack Developer",
    description,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
