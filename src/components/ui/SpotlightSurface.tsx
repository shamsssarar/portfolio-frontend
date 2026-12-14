"use client";

import type { HTMLAttributes, PointerEvent, ReactNode } from "react";

interface SpotlightSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  beam?: boolean;
}

export function SpotlightSurface({
  children,
  beam = false,
  className = "",
  onPointerMove,
  ...props
}: SpotlightSurfaceProps) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spotlight-x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--spotlight-y",
      `${event.clientY - rect.top}px`,
    );
    onPointerMove?.(event);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`spotlight-card ${beam ? "conic-border-beam" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
