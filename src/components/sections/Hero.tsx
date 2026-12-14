import { Download, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import profileImage from "../../../public/profile.webp";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import {
  FadeIn,
  StaggerGroup,
  StaggerItem,
  TypewriterText,
} from "@/components/ui/MotionPrimitives";
import { siteConfig } from "@/lib/site-config";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left Column: Text Content */}
        <StaggerGroup
          inView={false}
          stagger={0.1}
          delayChildren={0.05}
          className="flex flex-col gap-6 z-20 order-2 md:order-1"
        >
          <div>
            <StaggerItem>
              <span className="text-muted text-sm md:text-base font-mono tracking-wider uppercase mb-2 block">
                {siteConfig.location}
              </span>
            </StaggerItem>

            <StaggerItem>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground">
                {siteConfig.name}
                <span className="text-muted">.</span>
              </h1>
            </StaggerItem>

            <StaggerItem>
              <h2 className="text-2xl md:text-3xl font-medium text-muted mt-3 min-h-[2rem] md:min-h-[2.25rem] flex items-center">
                <TypewriterText text={siteConfig.role} />
              </h2>
            </StaggerItem>
          </div>

          <StaggerItem>
            <p className="text-muted text-base md:text-lg max-w-md leading-relaxed">
              I architect scalable web applications using Next.js, TypeScript,
              and Prisma. Combining analytical logic with clean, modern design
              to solve complex business problems.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="flex flex-wrap items-center gap-4 mt-2">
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
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="flex items-center gap-6 mt-4 mb-8 md:mb-0">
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
          </StaggerItem>
        </StaggerGroup>

        {/* Right Column: Visual/Image Content */}
        <FadeIn
          inView={false}
          delay={0.15}
          y={16}
          className="relative flex justify-center md:justify-end order-1 md:order-2 mb-4 md:mb-0"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-border to-transparent rounded-full blur-3xl opacity-20 pointer-events-none" />

          {/* Outer Precision Reticle Frame */}
          <div className="relative p-3 md:p-4">
            {/* Corner Crop Marks */}
            <span
              aria-hidden="true"
              className="hidden md:block absolute top-0 left-0 w-5 h-5 border-t border-l border-muted/60 pointer-events-none"
            />
            <span
              aria-hidden="true"
              className="hidden md:block absolute top-0 right-0 w-5 h-5 border-t border-r border-muted/40 pointer-events-none"
            />
            <span
              aria-hidden="true"
              className="hidden md:block absolute bottom-0 left-0 w-5 h-5 border-b border-l border-muted/40 pointer-events-none"
            />
            <span
              aria-hidden="true"
              className="hidden md:block absolute bottom-0 right-0 w-5 h-5 border-b border-r border-muted/60 pointer-events-none"
            />

            {/* Technical Spec Coordinate Tag */}
            <div
              aria-hidden="true"
              className="hidden md:flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-muted/70 mb-2 px-1"
            >
              <span>SYS.ARCH // BSc MATH</span>
              <span>UTC+6 // REMOTE</span>
            </div>

            <div className="relative w-72 h-72 md:w-[380px] md:h-[455px] rounded-full md:rounded-none clip-architectural-chamfer overflow-hidden border border-border bg-[#0a0a0a] z-10 flex items-center justify-center md:grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
              <Image
                src={profileImage}
                alt={`${siteConfig.name} — ${siteConfig.role}`}
                fill
                priority
                placeholder="blur"
                sizes="(max-width: 768px) 288px, 380px"
                className="object-cover object-top bg-transparent"
              />
              {/* Subtle inner chamfer border highlight */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute inset-0 ring-1 ring-inset ring-white/10 pointer-events-none"
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
