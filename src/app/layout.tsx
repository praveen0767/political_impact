import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ClientWrapper } from "@/components/layout/ClientWrapper";

// Primary Sans-Serif for clean data and UI elements
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
});

// Primary Serif for massive editorial headlines
const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://politicalimpact.in'),
  title: {
    default: "Political Impact | Strategic Advisory & Electoral Intelligence",
    template: "%s | Political Impact"
  },
  description: "A premium political consulting organization specializing in democratic research and electoral intelligence in India.",
  keywords: ["political consulting", "electoral intelligence", "political strategy", "India politics", "campaign management"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: "Political Impact | Strategic Advisory & Electoral Intelligence",
    description: "Architecting strategies that define democratic outcomes through rigorous research and absolute confidentiality.",
    siteName: "Political Impact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Political Impact | Strategic Advisory",
    description: "Architecting strategies that define democratic outcomes.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  }
};

import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <LocalBusinessSchema />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900 selection:bg-[var(--color-primary)]/20 selection:text-[var(--color-primary)] min-h-screen flex flex-col overflow-x-hidden">
        <ClientWrapper>
          {children}
        </ClientWrapper>
      </body>
    </html>
  );
}
