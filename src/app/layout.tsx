import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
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
        alt: "SwK Event Planner — Luxury & Corporate Events, Dubai",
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
      className={`${jakarta.variable} ${playfair.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0A0A0A] font-sans antialiased">
        <Navbar />
        <main className="flex-grow flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
