import { ExternalLink, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { projectsData, type Project } from "@/lib/projects";
import { GithubIcon } from "@/components/ui/Icons";
import {
  FadeIn,
  ParallaxCardShell,
  StaggerGroup,
} from "@/components/ui/MotionPrimitives";

function ProjectCard({ project }: { project: Project }) {
  return (
    <ParallaxCardShell
      className="relative group flex flex-col justify-between rounded-xl border border-border bg-[#0a0a0a] overflow-hidden hover:border-muted transition-all duration-500 hover:-translate-y-2 shadow-lg"
      media={
        <>
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            placeholder="blur"
            className="object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-90 group-hover:opacity-40 transition-opacity duration-500" />
        </>
      }
    >
      <div className="p-6 flex flex-col flex-grow bg-[#0a0a0a] z-20 relative">
        <div className="flex justify-between items-start gap-3 mb-4">
          <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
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

        <p className="text-sm text-muted mb-6 flex-grow leading-relaxed">
          {project.tagline}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono px-2 py-1 bg-background border border-border rounded text-muted"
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
    </ParallaxCardShell>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 border-t border-border/50 relative z-10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto w-full">
        <FadeIn className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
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

        <StaggerGroup className="relative grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
