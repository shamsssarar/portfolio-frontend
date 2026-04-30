import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MatrixRain from "@/components/ui/MatrixRain";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "S. Sarar | Full-Stack Software Engineer",
  description:
    "Portfolio of S. Sarar, specializing in Next.js, Prisma, and scalable web architectures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-[#050505]">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-foreground min-h-screen flex flex-col`}
      >
        {/* The Rain is set to layer z-0 */}
        <MatrixRain />

        {/* Navbar usually has z-50 in its own component, so it stays on top */}
        <Navbar />

        {/* CRITICAL FIX: relative z-10 puts your content ON TOP of the rain */}
        <div className="relative z-10 flex-grow">{children}</div>

        <Footer />
      </body>
    </html>
  );
}
