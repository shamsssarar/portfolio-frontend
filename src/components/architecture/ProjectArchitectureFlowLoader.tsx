"use client";

import dynamic from "next/dynamic";
import type { ProjectArchitectureSpec } from "@/lib/architecture-data";

const ProjectArchitectureFlow = dynamic(
  () => import("./ProjectArchitectureFlow"),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-2xl border border-border bg-surface overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-border bg-surface">
          <div className="h-3 w-44 bg-border/80 rounded animate-pulse mb-2" />
          <div className="h-6 w-72 bg-border/60 rounded animate-pulse" />
        </div>
        <div className="h-[360px] w-full bg-background flex items-center justify-center">
          <span className="text-xs font-mono uppercase tracking-widest text-muted animate-pulse">
            Initializing Interactive Architecture Graph...
          </span>
        </div>
      </div>
    ),
  },
);

export function ProjectArchitectureFlowLoader({
  spec,
}: {
  spec: ProjectArchitectureSpec;
}) {
  return <ProjectArchitectureFlow spec={spec} />;
}
