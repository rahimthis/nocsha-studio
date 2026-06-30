import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import { GoogleAnalytics } from "@next/third-parties/google";
import ChatButton from "./components/ui/Chatbutton";

export const metadata: Metadata = {
  title: "Nocsha Studio | Healthcare & Fitness Website Design",
  description:
    "Nocsha Studio builds high-converting websites for clinics, dentists, fitness coaches, and wellness businesses. Fast, modern, SEO-friendly web design that brings more bookings.",

  keywords: [
    "healthcare website design",
    "clinic website design",
    "fitness website design",
    "medical website development",
    "dentist website design",
    "next.js developer",
    "nocsha studio",
    "website for clinics",
    "fitness coach website",
  ],

  icons: {
  icon: "/favicon.png",
  shortcut: "/favicon.png",
},

  metadataBase: new URL("https://noscha-studio.vercel.app"),

  // ✅ Google Search Console verification
  verification: {
    google: "n-m88mmM5zsMRtYgourfl8ZUVGibwyn0hqzkviExbKw",
  },

  openGraph: {
    title: "Nocsha Studio | Healthcare & Fitness Web Design",
    description:
      "We design modern websites for clinics and fitness coaches that increase bookings and trust.",
    url: "https://noscha-studio.vercel.app",
    siteName: "Nocsha Studio",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Nocsha Studio",
    description:
      "High-converting websites for healthcare and fitness businesses.",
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
      <body className="antialiased relative">
        <Navbar />

        {/* Main page content */}
        <main>{children}</main>

        <Footer />

        {/* Google Analytics */}
        <GoogleAnalytics gaId="G-31V67NRBEX" />
        <ChatButton />
    
      </body>
    </html>
  );
}