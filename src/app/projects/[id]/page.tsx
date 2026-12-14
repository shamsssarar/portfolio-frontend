import { ViewTransition } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Layers,
  Wrench,
  Target,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { DeploymentStatusBadge } from "@/components/ui/DeploymentStatusBadge";
import { Magnetic } from "@/components/ui/Magnetic";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";
import { ProjectArchitectureFlowLoader } from "@/components/architecture/ProjectArchitectureFlowLoader";
import { ChallengeSimulator } from "@/components/architecture/ChallengeSimulator";
import { projectArchitectures } from "@/lib/architecture-data";
import { getProjectById, projectsData } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const canonicalUrl = `${siteConfig.url}/projects/${project.id}`;

  return {
    title: project.title,
    description: project.tagline,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${project.title} | ${siteConfig.name}`,
      description: project.tagline,
      url: canonicalUrl,
      siteName: siteConfig.headline,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${siteConfig.name}`,
      description: project.tagline,
    },
  };
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const projectIndex = projectsData.findIndex((p) => p.id === id);
  const project = projectIndex >= 0 ? projectsData[projectIndex] : undefined;

  if (!project) {
    notFound();
  }

  const architectureSpec = projectArchitectures[project.id];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 bg-transparent">
      <div className="max-w-5xl mx-auto">
        {/* Back Navigation */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors mb-12 group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Portfolio
        </Link>

        {/* Header Section */}
        <div className="border-b border-border pb-10 mb-10">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-muted shrink-0">
              Case Study // System Architecture
            </span>
            <div
              aria-hidden="true"
              className="h-px flex-grow max-w-xs bg-gradient-to-r from-muted/60 via-border to-transparent telemetry-rule"
            />
          </div>
          <ViewTransition name={`project-title-${project.id}`} share="morph">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 w-fit">
              {project.title}
            </h1>
          </ViewTransition>
          <p className="text-lg text-muted leading-relaxed mb-8 max-w-3xl">
            {project.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.2}>
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-[#0a0a0a] border border-border rounded-md text-foreground hover:border-muted transition-colors"
              >
                <GithubIcon size={20} /> Repository
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-foreground text-background font-medium rounded-md hover:bg-muted transition-colors"
              >
                <ExternalLink size={18} /> Live Deployment
              </a>
            </Magnetic>
            <DeploymentStatusBadge projectId={project.id} />
          </div>
        </div>

        {/* Visual Architecture / Application Preview */}
        <ViewTransition name={`project-media-${project.id}`} share="morph">
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-border bg-[#0a0a0a] mb-14 shadow-2xl">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        </ViewTransition>

        {/* Content Grid */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Main Details (Left/Center) */}
          <div className="md:col-span-2 flex flex-col gap-10">
            <section>
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2 mb-4">
                <Layers className="text-muted" size={24} /> System Overview
              </h2>
              <p className="text-muted leading-relaxed">{project.overview}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2 mb-4">
                <Wrench className="text-muted" size={24} /> Architecture
                Challenges
              </h2>
              <p className="text-muted leading-relaxed">{project.challenges}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2 mb-4">
                <Target className="text-muted" size={24} /> Future
                Implementation
              </h2>
              <p className="text-muted leading-relaxed">
                {project.futurePlans}
              </p>
            </section>
          </div>

          {/* Sidebar (Right) */}
          <div className="md:col-span-1">
            <SpotlightSurface
              beam
              className="p-6 bg-[#0a0a0a] border border-border rounded-xl sticky top-28"
            >
              <h3 className="text-sm font-mono tracking-wider text-muted uppercase mb-4 relative z-20">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2 relative z-20">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-sm font-medium bg-background border border-border rounded-md text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightSurface>
          </div>
        </div>

        {/* Tier 3.1: Interactive React Flow System Topology */}
        {architectureSpec && (
          <section aria-label="Interactive System Topology" className="mb-16">
            <ProjectArchitectureFlowLoader spec={architectureSpec} />
          </section>
        )}

        {/* Tier 3.2: Interactive Engineering Trade-Off Simulator (Zero-Client-JS Shiki) */}
        {architectureSpec && (
          <section
            aria-label="Engineering Trade-Off Simulator"
            className="mb-16"
          >
            <ChallengeSimulator spec={architectureSpec} />
          </section>
        )}

        {/* Next Architecture Case Study Navigator */}
        {nextProject && nextProject.id !== project.id && (
          <div className="pt-10 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-muted block mb-1">
                Continue Exploring
              </span>
              <p className="text-lg font-bold text-foreground">
                {nextProject.title}
              </p>
            </div>
            <Link
              href={`/projects/${nextProject.id}`}
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-border bg-[#0a0a0a] text-sm font-medium text-foreground hover:border-muted transition-colors w-fit"
            >
              Next Case Study
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
