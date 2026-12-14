"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, FileCode2 } from "lucide-react";
import type { ChallengeComparisonSide } from "@/lib/architecture-data";

interface ChallengeSimulatorClientProps {
  title: string;
  context: string;
  naive: ChallengeComparisonSide;
  engineered: ChallengeComparisonSide;
  naiveHtml: string;
  engineeredHtml: string;
}

export function ChallengeSimulatorClient({
  title,
  context,
  naive,
  engineered,
  naiveHtml,
  engineeredHtml,
}: ChallengeSimulatorClientProps) {
  const [mode, setMode] = useState<"engineered" | "naive">("engineered");

  const activeSide = mode === "engineered" ? engineered : naive;
  const activeHtml = mode === "engineered" ? engineeredHtml : naiveHtml;
  const isEngineered = mode === "engineered";

  return (
    <div className="rounded-2xl border border-border bg-surface overflow-hidden shadow-xl">
      {/* Header & Interactive Mode Switcher */}
      <div className="p-6 border-b border-border bg-surface flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="max-w-xl">
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted block mb-1">
            Engineering Trade-Off Simulator // Before vs. After
          </span>
          <h3 className="text-lg md:text-xl font-bold text-foreground mb-1.5">
            {title}
          </h3>
          <p className="text-xs md:text-sm text-muted leading-relaxed">
            {context}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Compare naive bottleneck against production architecture"
          className="inline-flex p-1 rounded-xl border border-border bg-surface-sunken shrink-0 self-start lg:self-center"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isEngineered}
            onClick={() => setMode("naive")}
            className={`relative px-3.5 py-2 rounded-lg text-xs font-mono transition-colors ${
              !isEngineered
                ? "text-amber-600 dark:text-amber-300 font-medium"
                : "text-muted hover:text-foreground"
            }`}
          >
            {!isEngineered && (
              <motion.span
                layoutId="simulator-tab-pill"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="absolute inset-0 rounded-lg bg-amber-500/15 border border-amber-500/35"
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <AlertTriangle size={13} className="text-amber-500" />
              <span className="text-foreground">Naive Bottleneck</span>
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={isEngineered}
            onClick={() => setMode("engineered")}
            className={`relative px-3.5 py-2 rounded-lg text-xs font-mono transition-colors ${
              isEngineered
                ? "text-emerald-600 dark:text-emerald-300 font-medium"
                : "text-muted hover:text-foreground"
            }`}
          >
            {isEngineered && (
              <motion.span
                layoutId="simulator-tab-pill"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="absolute inset-0 rounded-lg bg-emerald-500/15 border border-emerald-500/35"
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-emerald-500" />
              <span className="text-foreground">Production Fix</span>
            </span>
          </button>
        </div>
      </div>

      {/* Benchmark Readout + Explanation */}
      <div className="p-6 grid md:grid-cols-12 gap-6 border-b border-border/80 bg-surface-sunken/60">
        <div className="md:col-span-5 p-4 rounded-xl border border-border bg-surface flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                isEngineered
                  ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-600"
                  : "border-amber-500/35 bg-amber-500/10 text-amber-600"
              }`}
            >
              {activeSide.badge}
            </span>
            <span className="text-2xl font-bold font-mono text-foreground">
              {activeSide.metricValue}
            </span>
          </div>

          <div>
            <div className="w-full h-2 rounded-full bg-border overflow-hidden mb-2">
              <motion.div
                initial={false}
                animate={{ width: `${activeSide.barPercent}%` }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className={`h-full rounded-full ${
                  isEngineered ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
            </div>
            <span className="text-xs font-mono text-muted">
              {activeSide.metricSublabel}
            </span>
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col justify-center">
          <h4 className="text-base md:text-lg font-bold text-foreground mb-2">
            {activeSide.headline}
          </h4>
          <p className="text-sm text-muted leading-relaxed">
            {activeSide.summary}
          </p>
        </div>
      </div>

      {/* Zero-Client-JS Dual-Theme Shiki Code Window */}
      <div className="bg-background">
        <div className="px-5 py-2.5 border-b border-border/70 bg-surface flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-muted">
            <FileCode2 size={14} className="text-foreground" />
            <span>{activeSide.filename}</span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted/70">
            Prisma + TypeScript
          </span>
        </div>

        <div
          className="p-5 overflow-x-auto text-xs md:text-sm font-mono leading-relaxed [&_pre]:!bg-transparent [&_pre]:!m-0 [&_pre]:!p-0"
          dangerouslySetInnerHTML={{ __html: activeHtml }}
        />
      </div>
    </div>
  );
}
