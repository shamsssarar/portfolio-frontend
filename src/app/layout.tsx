import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MatrixRain from "@/components/ui/MatrixRain";
import CursorTrail from "@/components/ui/CursorTrail";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { ResumeViewerModal } from "@/components/ui/RecruiterActions";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { siteConfig } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.headline,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Shams Sarar",
    "Full-Stack Software Engineer",
    "Next.js Developer",
    "TypeScript",
    "Prisma ORM",
    "PostgreSQL",
    "Node.js",
    "Software Architecture",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.headline,
    title: siteConfig.headline,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.headline,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  url: siteConfig.url,
  email: siteConfig.email,
  sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Prisma ORM",
  ],
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('sd-theme');
    var theme = saved === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.classList.add('dark');
    document.documentElement.style.colorScheme = 'dark';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className="dark scroll-smooth bg-background"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        id="top"
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-foreground min-h-screen flex flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <ThemeProvider>
          {/* Layered Atmospheric Environment: Blueprint Grid + Vignetted Matrix + Matte Film Grain */}
          <div
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none bg-blueprint-grid"
          />

          <MatrixRain />
          <CursorTrail />

          <div
            aria-hidden="true"
            className="fixed inset-0 z-[1] pointer-events-none opacity-[0.024] bg-noise-grain"
          />

          {/* Compositor-Driven Top Reading Progress Laser */}
          <div
            aria-hidden="true"
            className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none scroll-progress-laser"
          />

          <Navbar />

          <div className="relative z-10 flex-grow">{children}</div>

          <Footer />

          {/* Global Interactive Developer Overlays */}
          <CommandPalette />
          <ResumeViewerModal />
        </ThemeProvider>
      </body>
    </html>
  );
}
