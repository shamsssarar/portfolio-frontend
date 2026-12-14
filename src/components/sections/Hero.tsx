import { Download, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import profileImage from "../../../public/profile.webp";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { CopyEmailButton } from "@/components/ui/RecruiterActions";
import { TypewriterText } from "@/components/ui/MotionPrimitives";
import { HeroChoreography } from "@/components/motion/HeroChoreography";
import { siteConfig } from "@/lib/site-config";

export default function Hero() {
  const nameWords = siteConfig.name.split(" ");

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full">
        <HeroChoreography>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column: Text Content */}
            <div className="flex flex-col gap-6 z-20 order-2 md:order-1">
              <div>
                {/* Masked Status & Location Line */}
                <div className="overflow-hidden mb-3">
                  <div
                    data-hero-badge
                    className="inline-flex items-center gap-2.5 text-muted text-xs md:text-sm font-mono tracking-wider uppercase px-3 py-1 rounded-full border border-border bg-surface/80"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{siteConfig.location}</span>
                  </div>
                </div>

                {/* Masked Split-Word Kinetic Headline */}
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground leading-[1.06]">
                  {nameWords.map((word, idx) => (
                    <span
                      key={word}
                      className="inline-block overflow-hidden align-bottom mr-[0.22em] last:mr-0 pb-1"
                    >
                      <span data-hero-word className="inline-block will-change-transform">
                        {word}
                        {idx === nameWords.length - 1 && (
                          <span className="text-muted">.</span>
                        )}
                      </span>
                    </span>
                  ))}
                </h1>

                {/* Progressive Typewriter Subtitle (Cursor vanishes on completion) */}
                <h2 className="text-2xl md:text-3xl font-medium text-muted mt-3 min-h-[2rem] md:min-h-[2.25rem] flex items-center">
                  <TypewriterText text={siteConfig.role} startDelayMs={480} />
                </h2>
              </div>

              <p
                data-hero-bio
                className="text-muted text-base md:text-lg max-w-md leading-relaxed"
              >
                I architect scalable web applications using Next.js, TypeScript,
                and Prisma. Combining analytical logic with clean, modern design
                to solve complex business problems.
              </p>

              <div
                data-hero-actions
                className="flex flex-wrap items-center gap-4 mt-2"
              >
                <Magnetic strength={0.22}>
                  <a
                    href={siteConfig.resumePath}
                    download={siteConfig.resumeDownloadName}
                    className="group flex items-center gap-2 px-6 py-3 bg-foreground text-background font-medium rounded-md hover:bg-muted transition-colors duration-300"
                  >
                    <Download
                      size={18}
                      className="group-hover:-translate-y-0.5 transition-transform duration-300"
                    />
                    Download Resume
                  </a>
                </Magnetic>
                <Magnetic strength={0.22}>
                  <Link
                    href="/#projects"
                    className="group flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded-md hover:border-muted transition-colors duration-300"
                  >
                    View Work
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform duration-300"
                    />
                  </Link>
                </Magnetic>
                <CopyEmailButton />
              </div>

              <div
                data-hero-socials
                className="flex items-center gap-6 mt-4 mb-8 md:mb-0"
              >
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground hover:-translate-y-1 transition-all duration-300"
                >
                  <GithubIcon size={24} />
                  <span className="sr-only">GitHub</span>
                </a>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground hover:-translate-y-1 transition-all duration-300"
                >
                  <LinkedinIcon size={24} />
                  <span className="sr-only">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right Column: Visual/Image Content */}
            <div className="relative flex justify-center md:justify-end order-1 md:order-2 mb-4 md:mb-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-border to-transparent rounded-full blur-3xl opacity-20 pointer-events-none" />

              {/* Outer Precision Reticle Frame */}
              <div className="relative p-3 md:p-4">
                <span
                  data-hero-reticle
                  aria-hidden="true"
                  className="hidden md:block absolute top-0 left-0 w-5 h-5 border-t border-l border-muted/60 pointer-events-none"
                />
                <span
                  data-hero-reticle
                  aria-hidden="true"
                  className="hidden md:block absolute top-0 right-0 w-5 h-5 border-t border-r border-muted/40 pointer-events-none"
                />
                <span
                  data-hero-reticle
                  aria-hidden="true"
                  className="hidden md:block absolute bottom-0 left-0 w-5 h-5 border-b border-l border-muted/40 pointer-events-none"
                />
                <span
                  data-hero-reticle
                  aria-hidden="true"
                  className="hidden md:block absolute bottom-0 right-0 w-5 h-5 border-b border-r border-muted/60 pointer-events-none"
                />

                <div
                  data-hero-reticle
                  aria-hidden="true"
                  className="hidden md:flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-muted/70 mb-2 px-1"
                >
                  <span>SYS.ARCH // BSc MATH</span>
                  <span>UTC+6 // REMOTE</span>
                </div>

                <div
                  data-hero-portrait-shell
                  className="relative w-72 h-72 md:w-[380px] md:h-[455px] rounded-full md:rounded-none clip-architectural-chamfer overflow-hidden border border-border bg-surface-sunken z-10 flex items-center justify-center md:grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
                >
                  <div
                    data-hero-portrait-img
                    className="relative w-full h-full will-change-transform"
                  >
                    <Image
                      src={profileImage}
                      alt={`${siteConfig.name} — ${siteConfig.role}`}
                      fill
                      priority
                      placeholder="blur"
                      sizes="(max-width: 768px) 288px, 380px"
                      className="object-cover object-top bg-transparent"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute inset-0 ring-1 ring-inset ring-foreground/10 pointer-events-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </HeroChoreography>
      </div>
    </section>
  );
}
