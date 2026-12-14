"use client";

import { useEffect, useState } from "react";
import type { DeploymentHealth } from "@/app/api/telemetry/route";

let cachedTelemetryPromise: Promise<Record<string, DeploymentHealth>> | null =
  null;

function fetchTelemetryOnce(): Promise<Record<string, DeploymentHealth>> {
  if (!cachedTelemetryPromise) {
    cachedTelemetryPromise = fetch("/api/telemetry")
      .then((res) => (res.ok ? res.json() : { systems: {} }))
      .then((data: { systems?: Record<string, DeploymentHealth> }) =>
        data.systems ?? {},
      )
      .catch(() => ({}));
  }
  return cachedTelemetryPromise;
}

export function DeploymentStatusBadge({ projectId }: { projectId: string }) {
  const [health, setHealth] = useState<DeploymentHealth | null>(null);

  useEffect(() => {
    let active = true;
    fetchTelemetryOnce().then((systems) => {
      if (active && systems[projectId]) {
        setHealth(systems[projectId]);
      }
    });
    return () => {
      active = false;
    };
  }, [projectId]);

  const isUp = health ? health.operational : true;

  return (
    <span
      title="Live Vercel deployment health telemetry"
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-border bg-background/90 text-[10px] font-mono tracking-wider uppercase text-muted"
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isUp ? "bg-emerald-400" : "bg-amber-400"
        }`}
      />
      <span>
        {isUp ? "Operational" : "Degraded"}
        {health?.latencyMs ? ` • ${health.latencyMs}ms` : ""}
      </span>
    </span>
  );
}
