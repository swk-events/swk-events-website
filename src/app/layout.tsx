import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const montserratMedium = localFont({
  src: "../../public/Fonts/Montserrat-Medium.ttf",
  variable: "--font-montserrat-medium",
  display: "swap",
  weight: "500",
  style: "normal",
});

const bigCaslon = localFont({
  src: [
    {
      path: "../../public/Fonts/BigCaslon.ttf",
      weight: "500",
      style: "normal",
    },
    // Same Medium file registered as italic so requests don't fall back to Georgia
    {
      path: "../../public/Fonts/BigCaslon.ttf",
      weight: "500",
      style: "italic",
    },
  ],
  variable: "--font-big-caslon",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SITE_URL = "https://swkeventplanner.ae";
const SITE_DESCRIPTION =
  "SwK Event Planner is a Dubai-based event management company specializing in delivering exceptional events with precision, creativity, and flawless execution. Led by founder Suzan Kouli.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SwK Event Planner | Luxury & Corporate Events Dubai",
    template: "%s | SwK Event Planner",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "event management Dubai",
    "luxury events Dubai",
    "corporate events Dubai",
    "wedding planner Dubai",
    "product launch events",
    "gala dinners",
    "event planner UAE",
  ],
  authors: [{ name: "SwK Event Planner" }],
  creator: "SwK Event Planner",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "SwK Event Planner",
    title: "SwK Event Planner | Luxury & Corporate Events Dubai",
    description: SITE_DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SwK Event Planner · Luxury & Corporate Events, Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SwK Event Planner | Luxury & Corporate Events Dubai",
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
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
      className={`${inter.variable} ${montserratMedium.variable} ${bigCaslon.variable} ${cormorant.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-[#0A0A0A] font-sans antialiased">
        <Navbar />
        <main className="flex-grow flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
