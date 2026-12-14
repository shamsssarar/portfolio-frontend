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
  ScrubbedCardSurface,
} from "@/components/motion/ProjectsDeck";

function FlagshipProjectCard({ project }: { project: Project }) {
  return (
    <ScrubbedCardSurface
      dataAttr="flagship"
      beam
      className="lg:col-span-12 relative group grid lg:grid-cols-12 rounded-2xl bg-[#0a0a0a] overflow-hidden transition-colors duration-500 shadow-2xl"
      mediaWrapperClassName="lg:col-span-7 min-h-[240px] sm:min-h-[300px] lg:min-h-[360px] w-full border-b lg:border-b-0 lg:border-r border-border relative overflow-hidden bg-[#050505]"
      media={
        <ViewTransition name={`project-media-${project.id}`} share="morph">
          <Link
            href={`/projects/${project.id}`}
            aria-label={`Inspect ${project.title} architecture`}
            className="block relative h-full w-full"
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              placeholder="blur"
              className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              sizes="(max-width: 1024px) 100vw, 660px"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-transparent via-transparent to-[#0a0a0a]/85 opacity-80 group-hover:opacity-35 transition-opacity duration-500" />
          </Link>
        </ViewTransition>
      }
    >
      <div className="lg:col-span-5 p-7 md:p-8 flex flex-col justify-between bg-[#0a0a0a] z-20 relative">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.18em] uppercase px-2.5 py-1 rounded-full border border-border bg-background text-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                01 // Flagship System
              </span>
              <DeploymentStatusBadge projectId={project.id} />
            </div>

            <div className="flex gap-3 shrink-0">
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} repository on GitHub`}
                className="text-muted hover:text-foreground transition-colors z-30 relative"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live deployment`}
                className="text-muted hover:text-foreground transition-colors z-30 relative"
              >
                <ExternalLink size={20} />
              </a>
            </div>
          </div>

          <ViewTransition name={`project-title-${project.id}`} share="morph">
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors duration-300 mb-3 w-fit">
              {project.title}
            </h3>
          </ViewTransition>

          <p className="text-sm md:text-base text-muted mb-5 leading-relaxed">
            {project.tagline}
          </p>

          <div className="p-3.5 rounded-lg border border-border/80 bg-background/70 mb-6">
            <span className="block text-[10px] font-mono uppercase tracking-widest text-muted/80 mb-1">
              Key Engineering Challenge
            </span>
            <p className="text-xs text-muted leading-relaxed line-clamp-2">
              {project.challenges}
            </p>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-2.5 py-1 bg-background border border-border rounded text-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <Link
            href={`/projects/${project.id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground group/btn w-fit z-30 relative"
          >
            View Full Architecture
            <ArrowRight
              size={16}
              className="group-hover/btn:translate-x-1 transition-transform duration-300"
            />
          </Link>
        </div>
      </div>
    </ScrubbedCardSurface>
  );
}

function BentoProjectCard({
  project,
  indexLabel,
  spanClassName,
}: {
  project: Project;
  indexLabel: string;
  spanClassName: string;
}) {
  return (
    <ScrubbedCardSurface
      dataAttr="secondary"
      className={`${spanClassName} relative group flex flex-col justify-between rounded-2xl border border-border bg-[#0a0a0a] overflow-hidden hover:border-muted/60 transition-colors duration-500 shadow-xl`}
      mediaWrapperClassName="h-56 sm:h-60 w-full border-b border-border relative overflow-hidden bg-[#050505]"
      media={
        <ViewTransition name={`project-media-${project.id}`} share="morph">
          <Link
            href={`/projects/${project.id}`}
            aria-label={`Inspect ${project.title} architecture`}
            className="block relative h-full w-full"
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              placeholder="blur"
              className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-90 group-hover:opacity-35 transition-opacity duration-500" />
          </Link>
        </ViewTransition>
      }
    >
      <div className="p-6 md:p-7 flex flex-col flex-grow bg-[#0a0a0a] z-20 relative">
        <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-muted/80">
              {indexLabel}
            </span>
            <DeploymentStatusBadge projectId={project.id} />
          </div>
          <div className="flex gap-3 shrink-0">
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} repository on GitHub`}
              className="text-muted hover:text-foreground transition-colors z-30 relative"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live deployment`}
              className="text-muted hover:text-foreground transition-colors z-30 relative"
            >
              <ExternalLink size={20} />
            </a>
          </div>
        </div>

        <ViewTransition name={`project-title-${project.id}`} share="morph">
          <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-accent transition-colors duration-300 mb-3 w-fit">
            {project.title}
          </h3>
        </ViewTransition>

        <p className="text-sm text-muted mb-6 flex-grow leading-relaxed">
          {project.tagline}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono px-2.5 py-1 bg-background border border-border rounded text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.id}`}
          className="flex items-center gap-2 text-sm font-medium text-foreground group/btn w-fit z-30 relative"
        >
          View Full Architecture
          <ArrowRight
            size={16}
            className="group-hover/btn:translate-x-1 transition-transform duration-300"
          />
        </Link>
      </div>
    </ScrubbedCardSurface>
  );
}

export default function Projects() {
  const [flagshipProject, ...secondaryProjects] = projectsData;

  return (
    <section
      id="projects"
      className="py-24 px-6 border-t border-border/50 relative z-10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto w-full">
        <FadeIn className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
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

        <ProjectsDeck>
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6">
            {flagshipProject && (
              <FlagshipProjectCard project={flagshipProject} />
            )}

            {secondaryProjects.map((project, idx) => (
              <BentoProjectCard
                key={project.id}
                project={project}
                indexLabel={`0${idx + 2} // Production Architecture`}
                spanClassName={idx === 0 ? "lg:col-span-7" : "lg:col-span-5"}
              />
            ))}
          </div>
        </ProjectsDeck>
      </div>
    </section>
  );
}
