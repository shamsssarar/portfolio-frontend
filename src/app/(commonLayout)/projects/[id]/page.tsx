import { getProjectById, projectsData } from "@/lib/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Layers, Wrench, Target } from "lucide-react";

// Custom GitHub Icon
const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path></svg>
);

// This generates the static routes at build time
export function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

// FIX: In Next.js 15, params must be treated as a Promise
export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  // Await the params before using the ID
  const resolvedParams = await params;
  const project = getProjectById(resolvedParams.id);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 bg-transparent">
      <div className="max-w-4xl mx-auto">
        
        {/* Back Navigation */}
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors mb-12 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </Link>

        {/* Header Section */}
        <div className="border-b border-border pb-10 mb-10">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
            {project.title}
          </h1>
          <p className="text-lg text-muted leading-relaxed mb-8">
            {project.tagline}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href={project.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-[#0a0a0a] border border-border rounded-md text-foreground hover:border-muted transition-colors">
              <GithubIcon /> Repository
            </a>
            <a href={project.liveLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-foreground text-background font-medium rounded-md hover:bg-muted transition-colors">
              <ExternalLink size={18} /> Live Deployment
            </a>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-3 gap-12">
          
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
                <Wrench className="text-muted" size={24} /> Architecture Challenges
              </h2>
              <p className="text-muted leading-relaxed">{project.challenges}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2 mb-4">
                <Target className="text-muted" size={24} /> Future Implementation
              </h2>
              <p className="text-muted leading-relaxed">{project.futurePlans}</p>
            </section>
          </div>

          {/* Sidebar (Right) */}
          <div className="md:col-span-1">
            <div className="p-6 bg-[#0a0a0a] border border-border rounded-xl sticky top-24">
              <h3 className="text-sm font-mono tracking-wider text-muted uppercase mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, index) => (
                  <span key={index} className="px-3 py-1.5 text-sm font-medium bg-background border border-border rounded-md text-foreground">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}