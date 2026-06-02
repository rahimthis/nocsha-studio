import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";

export const metadata: Metadata = {
  title: "Premium Web Agency | Websites & Booking Systems for Clinics & Fitness",
  description: "I help clinics and fitness brands get more bookings through modern websites, redesigns, and online booking systems. Serving businesses across Europe.",
  keywords: "web design, booking systems, clinic websites, fitness websites, web development, website redesign",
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
      </body>
    </html>
  );
}