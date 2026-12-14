"use client";

import { useMemo, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  BackgroundVariant,
  MarkerType,
  type Node,
  type Edge,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { CheckCircle2, Cpu, ShieldCheck } from "lucide-react";
import type {
  ArchitectureNodeSpec,
  ProjectArchitectureSpec,
} from "@/lib/architecture-data";

type SystemNodeData = ArchitectureNodeSpec & {
  isSelected: boolean;
  [key: string]: unknown;
};

function SystemArchitectureNode({ data }: NodeProps<Node<SystemNodeData>>) {
  return (
    <div
      className={`w-[215px] rounded-xl px-4 py-3.5 transition-all duration-300 cursor-pointer select-none ${
        data.isSelected
          ? "bg-[#111111] border-2 border-foreground shadow-[0_0_28px_rgba(255,255,255,0.14)]"
          : "bg-[#0a0a0a]/95 border border-border hover:border-muted"
      }`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-2 !h-2 !bg-muted !border-background"
      />

      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-[10px] font-mono tracking-wider uppercase text-muted">
          {data.layer}
        </span>
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            data.isSelected ? "bg-emerald-400" : "bg-muted/60"
          }`}
        />
      </div>

      <div className="text-sm font-bold text-foreground leading-snug mb-1">
        {data.title}
      </div>

      <div className="text-[11px] font-mono text-muted/90 truncate mb-2">
        {data.tech}
      </div>

      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-background border border-border text-[10px] font-mono text-foreground/85">
        <span>{data.status}</span>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="!w-2 !h-2 !bg-foreground !border-background"
      />
    </div>
  );
}

const nodeTypes = {
  systemNode: SystemArchitectureNode,
};

export default function ProjectArchitectureFlow({
  spec,
}: {
  spec: ProjectArchitectureSpec;
}) {
  const [selectedId, setSelectedId] = useState<string>(
    spec.nodes[0]?.id ?? "",
  );

  const selectedNode =
    spec.nodes.find((n) => n.id === selectedId) ?? spec.nodes[0];

  const nodes = useMemo<Node<SystemNodeData>[]>(
    () =>
      spec.nodes.map((node) => ({
        id: node.id,
        type: "systemNode",
        position: node.position,
        data: {
          ...node,
          isSelected: node.id === selectedNode?.id,
        },
      })),
    [spec.nodes, selectedNode?.id],
  );

  const edges = useMemo<Edge[]>(
    () =>
      spec.edges.map((edge) => {
        const touchesSelected =
          edge.source === selectedNode?.id || edge.target === selectedNode?.id;

        return {
          id: edge.id,
          source: edge.source,
          target: edge.target,
          label: edge.label,
          animated: true,
          style: {
            stroke: touchesSelected ? "#ffffff" : "#525252",
            strokeWidth: touchesSelected ? 2 : 1.4,
          },
          labelStyle: {
            fill: "#d4d4d4",
            fontSize: 10,
            fontFamily: "var(--font-geist-mono), monospace",
          },
          labelBgStyle: {
            fill: "#0a0a0a",
            stroke: "#262626",
            strokeWidth: 1,
          },
          labelBgPadding: [6, 3] as [number, number],
          labelBgBorderRadius: 4,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: touchesSelected ? "#ffffff" : "#737373",
            width: 16,
            height: 16,
          },
        };
      }),
    [spec.edges, selectedNode?.id],
  );

  return (
    <div className="rounded-2xl border border-border bg-[#080808] overflow-hidden shadow-2xl">
      {/* Diagram Header */}
      <div className="px-6 py-4 border-b border-border bg-[#0a0a0a] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted block mb-1">
            Interactive Topology // React Flow Engine
          </span>
          <h3 className="text-lg md:text-xl font-bold text-foreground">
            {spec.diagramTitle}
          </h3>
        </div>
        <span className="text-xs font-mono text-muted bg-background border border-border px-3 py-1.5 rounded-full w-fit">
          Pan • Zoom • Click Node to Inspect
        </span>
      </div>

      {/* Quick Accessible Node Selector Strip */}
      <div
        role="tablist"
        aria-label="System architecture nodes"
        className="px-6 py-3 border-b border-border/70 bg-[#070707] flex flex-wrap gap-2"
      >
        {spec.nodes.map((node) => {
          const active = node.id === selectedNode?.id;
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(node.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                active
                  ? "bg-foreground text-background font-semibold"
                  : "bg-[#0e0e0e] text-muted border border-border hover:text-foreground hover:border-muted"
              }`}
            >
              {node.title}
            </button>
          );
        })}
      </div>

      {/* React Flow Interactive Viewport */}
      <div className="h-[340px] md:h-[380px] w-full bg-[#050505]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodeClick={(_, node) => setSelectedId(node.id)}
          fitView
          fitViewOptions={{ padding: 0.16 }}
          minZoom={0.55}
          maxZoom={1.5}
          nodesDraggable={false}
          nodesConnectable={false}
          proOptions={{ hideAttribution: true }}
          className="dark !bg-[#050505]"
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={22}
            size={1}
            color="#242424"
          />
          <Controls
            showInteractive={false}
            className="!bg-[#0a0a0a] !border-border !shadow-xl [&_button]:!bg-[#0a0a0a] [&_button]:!border-border [&_button]:!fill-neutral-400 hover:[&_button]:!fill-white"
          />
        </ReactFlow>
      </div>

      {/* Selected Node Deep-Dive Inspector */}
      {selectedNode && (
        <div className="p-6 bg-[#0a0a0a] border-t border-border grid md:grid-cols-12 gap-6">
          <div className="md:col-span-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted mb-2">
                <Cpu size={14} className="text-foreground" />
                <span>{selectedNode.layer}</span>
              </div>
              <h4 className="text-xl font-bold text-foreground mb-2">
                {selectedNode.title}
              </h4>
              <p className="text-sm text-muted leading-relaxed">
                {selectedNode.summary}
              </p>
            </div>

            <div className="p-3.5 rounded-lg border border-border bg-background/80 flex items-start gap-2.5">
              <ShieldCheck
                size={16}
                className="text-emerald-400 shrink-0 mt-0.5"
              />
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-widest text-muted mb-0.5">
                  Architectural Invariant
                </span>
                <p className="text-xs text-foreground/90 leading-relaxed">
                  {selectedNode.invariant}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 p-4 rounded-xl border border-border bg-[#060606]">
            <span className="block text-[11px] font-mono uppercase tracking-widest text-muted mb-3">
              Schema Models, Endpoints &amp; Runtime Contracts
            </span>
            <ul className="flex flex-col gap-2.5">
              {selectedNode.artifacts.map((artifact) => (
                <li
                  key={artifact}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-md bg-[#0c0c0c] border border-border/70 text-xs font-mono text-foreground/90"
                >
                  <CheckCircle2
                    size={14}
                    className="text-muted shrink-0"
                  />
                  <span className="break-all">{artifact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
