"use client";

import { useEffect, useRef } from "react";
import type { PortfolioTheme } from "@/components/ui/ThemeProvider";

const TRAIL_LENGTH = 32;
const STORAGE_KEY = "sd-cursor-trail";

interface TrailPoint {
  x: number;
  y: number;
}

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (coarsePointerQuery.matches || reducedMotionQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    let isEnabled = window.sessionStorage.getItem(STORAGE_KEY) !== "off";
    let themeMode: PortfolioTheme =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";
    let hasPointer = false;
    let isHoveringInteractive = false;

    const pointer = { x: -100, y: -100 };
    const points: TrailPoint[] = [];

    const configureCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureCanvas();

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const drawFrame = () => {
      if (
        !isEnabled ||
        document.hidden ||
        reducedMotionQuery.matches ||
        !hasPointer
      ) {
        ctx.clearRect(0, 0, width, height);
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Pull head smoothly toward live pointer and cascade trailing points
      points[0].x += (pointer.x - points[0].x) * 0.58;
      points[0].y += (pointer.y - points[0].y) * 0.58;

      let totalMotion =
        Math.abs(pointer.x - points[0].x) + Math.abs(pointer.y - points[0].y);

      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const dx = prev.x - curr.x;
        const dy = prev.y - curr.y;

        // Faster follow near the tip, slightly silkier drag toward the tail
        const follow = 0.44 - (i / points.length) * 0.08;
        curr.x += dx * follow;
        curr.y += dy * follow;

        totalMotion += Math.abs(dx) + Math.abs(dy);
      }

      // Auto-sleep when ribbon has retracted cleanly into the cursor tip
      if (totalMotion < 0.25) {
        rafId = null;
        return;
      }

      const isLight = themeMode === "light";
      const headWidth = isHoveringInteractive ? 15 : 12;
      const tailWidth = 2.5;
      const maxAlpha = isLight ? 0.85 : 1.0;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Draw from far tail -> cursor head so the dense tip always layers cleanly on top
      for (let i = points.length - 2; i >= 0; i--) {
        const p0 = points[i];
        const p1 = points[i + 1];

        const t = 1 - i / (points.length - 1); // 1 near cursor, 0 at far tail
        const segmentWidth = tailWidth + (headWidth - tailWidth) * Math.pow(t, 1.1);
        const alpha = maxAlpha * Math.pow(t, 0.9);

        if (alpha < 0.01) continue;

        // Smooth quadratic Bézier midpoint bridging consecutive trail nodes
        const prev = i > 0 ? points[i - 1] : p0;
        const midStartX = (prev.x + p0.x) * 0.5;
        const midStartY = (prev.y + p0.y) * 0.5;
        const midEndX = (p0.x + p1.x) * 0.5;
        const midEndY = (p0.y + p1.y) * 0.5;

        ctx.beginPath();
        ctx.moveTo(midStartX, midStartY);
        ctx.quadraticCurveTo(p0.x, p0.y, midEndX, midEndY);

        ctx.lineWidth = segmentWidth;
        ctx.strokeStyle = isLight
          ? `rgba(9, 9, 11, ${alpha})`
          : `rgba(255, 255, 255, ${alpha})`;

        if (!isLight && t > 0.72) {
          ctx.shadowColor = "rgba(255, 255, 255, 0.35)";
          ctx.shadowBlur = 8 * t;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.stroke();
      }

      ctx.shadowBlur = 0;
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const wakeLoop = () => {
      if (
        rafId === null &&
        isEnabled &&
        !document.hidden &&
        !reducedMotionQuery.matches
      ) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isEnabled || event.pointerType === "touch") return;

      pointer.x = event.clientX;
      pointer.y = event.clientY;

      if (!hasPointer) {
        hasPointer = true;
        points.length = 0;
        for (let i = 0; i < TRAIL_LENGTH; i++) {
          points.push({ x: pointer.x, y: pointer.y });
        }
      }

      const target = event.target as HTMLElement | null;
      isHoveringInteractive = Boolean(
        target?.closest('a, button, [role="tab"], input, textarea'),
      );

      wakeLoop();
    };

    const handlePointerLeave = () => {
      hasPointer = false;
      isHoveringInteractive = false;
      stopLoop();
      ctx.clearRect(0, 0, width, height);
    };

    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(configureCanvas, 150);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
        ctx.clearRect(0, 0, width, height);
      }
    };

    const handleThemeChange = (event: Event) => {
      themeMode = (event as CustomEvent<PortfolioTheme>).detail;
      ctx.clearRect(0, 0, width, height);
    };

    const handleCursorToggle = (event: Event) => {
      isEnabled = (event as CustomEvent<boolean>).detail;
      if (!isEnabled) {
        stopLoop();
        ctx.clearRect(0, 0, width, height);
      }
    };

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        stopLoop();
        ctx.clearRect(0, 0, width, height);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("sd:theme-change", handleThemeChange);
    window.addEventListener("sd:cursor-toggle", handleCursorToggle);
    reducedMotionQuery.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      stopLoop();
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("sd:theme-change", handleThemeChange);
      window.removeEventListener("sd:cursor-toggle", handleCursorToggle);
      reducedMotionQuery.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[55] h-full w-full pointer-events-none"
    />
  );
}
