"use client";

import { useEffect, useRef } from "react";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";
const CHARS = CHARSET.split("");
const FONT_SIZE = 14;
const FRAME_INTERVAL_MS = 33; // ~30 FPS

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (reducedMotionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let drops: number[] = [];
    let rafId: number | null = null;
    let lastFrameTime = 0;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    const configureCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextColumns = Math.ceil(width / FONT_SIZE);
      if (nextColumns > drops.length) {
        const previousLength = drops.length;
        drops.length = nextColumns;
        for (let i = previousLength; i < nextColumns; i++) {
          drops[i] = Math.floor(Math.random() * -25);
        }
      } else if (nextColumns < drops.length) {
        drops = drops.slice(0, nextColumns);
      }
    };

    configureCanvas();

    const drawFrame = (timestamp: number) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      if (timestamp - lastFrameTime >= FRAME_INTERVAL_MS) {
        lastFrameTime = timestamp;

        ctx.fillStyle = "rgba(5, 5, 5, 0.1)";
        ctx.fillRect(0, 0, width, height);

        ctx.fillStyle = "#555555";
        ctx.font = `${FONT_SIZE}px monospace`;

        for (let i = 0; i < drops.length; i++) {
          const text = CHARS[Math.floor(Math.random() * CHARS.length)];
          ctx.fillText(text, i * FONT_SIZE, drops[i] * FONT_SIZE);

          if (drops[i] * FONT_SIZE > height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (rafId === null && !document.hidden && !reducedMotionQuery.matches) {
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        configureCanvas();
      }, 150);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        stopLoop();
        ctx.clearRect(0, 0, width, height);
      } else {
        configureCanvas();
        startLoop();
      }
    };

    startLoop();
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      stopLoop();
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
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
      className="fixed inset-0 z-0 h-full w-full pointer-events-none opacity-40 mask-matrix-vignette"
    />
  );
}
