import type { Metadata } from "next";
import { Hanken_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

import { siteConfig } from "@/lib/config";
import SnowplowInit from "@/components/snowplow-init";
import Header from "@/components/Header";
import DemoFooter from "@/components/DemoFooter";
import ConsentManager from "@/components/ConsentManager";
import SignalsInspector from "@/components/SignalsInspector";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.seo.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${hanken.variable} ${spaceMono.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-background">
        {/* Provider nesting (mandatory): SnowplowInit > UserProvider > children */}
        <SnowplowInit>
          <Header />
          <main className="flex-1">{children}</main>
          <DemoFooter />
          <ConsentManager />
          <SignalsInspector />
        </SnowplowInit>
      </body>
    </html>
  );
}
