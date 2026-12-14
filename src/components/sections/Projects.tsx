import { ViewTransition } from "react";
import { ExternalLink, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { projectsData, type Project } from "@/lib/projects";
import { GithubIcon } from "@/components/ui/Icons";
import { DeploymentStatusBadge } from "@/components/ui/DeploymentStatusBadge";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import {
  ProjectsDeck,
  CarouselCardSurface,
} from "@/components/motion/ProjectsDeck";

function ProjectStageCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const indexNum = String(index + 1).padStart(2, "0");
  const indexLabel = `${indexNum} // ${
    index === 0 ? "Flagship System" : "Production Architecture"
  }`;

  const displayHost = project.liveLink
    ? project.liveLink.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${project.id}.app`;

  return (
    <CarouselCardSurface
      href={`/projects/${project.id}`}
      title={project.title}
      media={
        <div className="flex flex-col h-full w-full bg-surface-sunken">
          {/* Sleek Browser / System Viewport Chrome */}
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-border/80 dark:border-white/10 bg-background/90 backdrop-blur-sm shrink-0 z-10">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-foreground/20 group-hover:bg-rose-400/80 transition-colors duration-300" />
              <span className="h-2 w-2 rounded-full bg-foreground/20 group-hover:bg-amber-400/80 transition-colors duration-300" />
              <span className="h-2 w-2 rounded-full bg-foreground/20 group-hover:bg-emerald-400/80 transition-colors duration-300" />
            </div>
            <span className="text-[10px] font-mono text-muted/80 truncate max-w-[180px] px-2 py-0.5 rounded bg-surface border border-border/60">
              {displayHost}
            </span>
            <span className="text-[10px] font-mono text-muted/50 tabular-nums">
              {indexNum}
            </span>
          </div>

          {/* Framed Screenshot with Dark-Mode Tone Balancing */}
          <ViewTransition name={`project-media-${project.id}`} share="morph">
            <div className="relative flex-1 w-full overflow-hidden">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                placeholder="blur"
                className="object-cover object-top group-hover:object-[50%_22%] opacity-92 dark:brightness-[0.84] dark:contrast-[1.06] group-hover:opacity-100 group-hover:dark:brightness-95 group-hover:scale-[1.03] transition-[transform,opacity,filter,object-position] duration-1000 ease-out"
                sizes="(max-width: 1024px) 100vw, 420px"
              />
              {/* Soft architectural vignette so bright edges blend smoothly into the card */}
              <div className="absolute inset-0 bg-gradient-to-t from-surface/75 via-transparent to-black/10 opacity-85 group-hover:opacity-45 transition-opacity duration-500" />
              <div className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-surface/80 to-transparent" />
            </div>
          </ViewTransition>
        </div>
      }
    >
      <div className="lg:col-span-6 p-6 md:p-7 flex flex-col justify-between bg-surface relative overflow-hidden">
        {/* Faint architectural index watermark in the corner */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-5 -right-2 text-[110px] font-mono font-bold leading-none text-foreground/[0.025] dark:text-white/[0.03] group-hover:text-foreground/[0.05] dark:group-hover:text-white/[0.055] transition-colors duration-500"
        >
          {indexNum}
        </span>

        <div>
          {/* Top Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.18em] uppercase px-2.5 py-1 rounded-full border border-border dark:border-white/15 bg-background/80 text-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]" />
                {indexLabel}
              </span>
              <DeploymentStatusBadge projectId={project.id} />
            </div>

            {/* External Action Buttons (z-30 stays above the full-card Link) */}
            <div className="flex gap-1.5 shrink-0 relative z-30">
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} repository on GitHub`}
                className="p-1.5 rounded-lg border border-transparent hover:border-border dark:hover:border-white/15 hover:bg-background text-muted hover:text-foreground transition-all duration-200"
              >
                <GithubIcon size={17} />
              </a>
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live deployment`}
                className="p-1.5 rounded-lg border border-transparent hover:border-border dark:hover:border-white/15 hover:bg-background text-muted hover:text-foreground transition-all duration-200"
              >
                <ExternalLink size={17} />
              </a>
            </div>
          </div>

          <ViewTransition name={`project-title-${project.id}`} share="morph">
            <h3 className="text-2xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors duration-300 mb-2 w-fit">
              {project.title}
            </h3>
          </ViewTransition>

          <p className="text-sm text-muted mb-4 leading-relaxed line-clamp-2">
            {project.tagline}
          </p>

          {/* Engineering Challenge Callout with Left Accent Rail */}
          <div className="p-3 rounded-lg border border-border/80 dark:border-white/10 border-l-2 border-l-foreground/40 dark:border-l-white/40 bg-background/60 mb-5">
            <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-muted/80 mb-1">
              Key Engineering Challenge
            </span>
            <p className="text-xs text-muted leading-relaxed line-clamp-2">
              {project.challenges}
            </p>
          </div>
        </div>

        <div>
          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.techStack.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2.5 py-0.5 bg-background/80 border border-border/90 dark:border-white/10 rounded-md text-muted group-hover:border-foreground/25 dark:group-hover:border-white/25 group-hover:text-foreground/90 transition-colors duration-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Upgraded Tactile CTA Row */}
          <div className="flex items-center justify-between pt-3.5 border-t border-border/70 dark:border-white/10">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-foreground">
              Inspect Architecture
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1.5 transition-transform duration-300"
              />
            </span>
            <span className="text-[10px] font-mono text-muted/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              OPEN CASE STUDY ↗
            </span>
          </div>
        </div>
      </div>
    </CarouselCardSurface>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 border-t border-border/50 relative z-10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto w-full">
        <FadeIn className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="w-full">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-xs font-mono tracking-[0.2em] uppercase text-muted shrink-0">
                03 // Systems &amp; Execution
              </span>
              <div
                aria-hidden="true"
                className="h-px flex-grow max-w-xs bg-gradient-to-r from-muted/60 via-border to-transparent telemetry-rule"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Featured Engineering<span className="text-muted">.</span>
            </h2>
            <p className="text-muted mt-4 max-w-2xl text-base md:text-lg">
              Showcasing full-stack architectures, focusing on strict TypeScript
              implementation, robust Prisma schemas, and seamless UI
              integration.
            </p>
          </div>
        </FadeIn>
        <ProjectsDeck
          projects={projectsData.map((p) => ({ id: p.id, title: p.title }))}
        >
          {projectsData.map((project, idx) => (
            <ProjectStageCard key={project.id} project={project} index={idx} />
          ))}
        </ProjectsDeck>
      </div>
    </section>
  );
}
