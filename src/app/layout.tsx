import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LanguageProvider } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Echo Finance — Personal Finance Tools & Guides",
    template: "%s | Echo Finance",
  },
  description:
    "Free personal finance calculators, structured guides, and playbooks to help you budget smarter, build emergency savings, pay off debt, and plan for retirement.",
  keywords: [
    "personal finance",
    "budget calculator",
    "savings calculator",
    "debt payoff",
    "retirement planning",
    "emergency fund",
    "financial literacy",
  ],
  authors: [{ name: "Echo Finance" }],
  creator: "Echo Finance",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://echofinance.app",
    siteName: "Echo Finance",
    title: "Echo Finance — Personal Finance Tools & Guides",
    description:
      "Free personal finance calculators, structured guides, and playbooks to help you budget smarter, build emergency savings, pay off debt, and plan for retirement.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Echo Finance — Personal Finance Tools & Guides",
    description:
      "Free personal finance calculators, structured guides, and playbooks to help you budget smarter.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0c1425",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <div className="bg-mesh" />
        <LanguageProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
