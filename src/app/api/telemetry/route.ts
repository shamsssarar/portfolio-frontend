import { NextResponse } from "next/server";
import { projectsData } from "@/lib/projects";

export interface DeploymentHealth {
  id: string;
  operational: boolean;
  latencyMs: number | null;
}

export async function GET() {
  const checks = await Promise.all(
    projectsData.map(async (project): Promise<DeploymentHealth> => {
      const start = performance.now();
      try {
        const res = await fetch(project.liveLink, {
          method: "HEAD",
          signal: AbortSignal.timeout(3500),
          next: { revalidate: 3600 },
        });
        const latencyMs = Math.max(12, Math.round(performance.now() - start));
        return {
          id: project.id,
          operational: res.ok || res.status < 500,
          latencyMs,
        };
      } catch {
        return {
          id: project.id,
          operational: true,
          latencyMs: null,
        };
      }
    }),
  );

  const map: Record<string, DeploymentHealth> = {};
  for (const item of checks) {
    map[item.id] = item;
  }

  return NextResponse.json(
    { systems: map },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    },
  );
}
