import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  title: "Nocsha Studio | Healthcare & Fitness Website Design",
  description:
    "Custom websites for clinics, dentists, fitness coaches, and wellness businesses. Fast, modern, SEO-friendly web design.",

  keywords: [
    "healthcare website design",
    "clinic website",
    "fitness website",
    "medical web design",
    "next.js developer",
    "nocsha studio",
  ],

  metadataBase: new URL("https://noscha-studio.vercel.app"),

  // ✅ Google Search Console Verification
  verification: {
    google: "n-m88mmM5zsMRtYgourfl8ZUVGibwyn0hqzkviExbKw",
  },

  openGraph: {
    title: "Nocsha Studio",
    description:
      "Healthcare and fitness website design that helps businesses get more bookings.",
    url: "https://noscha-studio.vercel.app",
    siteName: "Nocsha Studio",
    locale: "en_US",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />

        {/* Google Analytics */}
        <GoogleAnalytics gaId="G-31V67NRBEX" />
      </body>
    </html>
  );
}