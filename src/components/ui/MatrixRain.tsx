"use client";

import { useEffect, useRef, useState } from "react";
import type { PortfolioTheme } from "@/components/ui/ThemeProvider";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";
const CHARS = CHARSET.split("");
const FONT_SIZE = 14;
const BASE_FRAME_INTERVAL_MS = 33; // ~30 FPS baseline
const STORAGE_KEY = "sd-ambient-matrix";

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isPausedRef = useRef(false);
  const themeModeRef = useRef<PortfolioTheme>("dark");
  const [isPaused, setIsPaused] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    themeModeRef.current =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";

    const savedPref = window.sessionStorage.getItem(STORAGE_KEY);
    const initialPaused = savedPref === "paused";
    isPausedRef.current = initialPaused;

    const syncTimer = setTimeout(() => {
      setIsReducedMotion(reducedMotionQuery.matches);
      setIsPaused(initialPaused);
    }, 0);

    const canvas = canvasRef.current;
    if (!canvas) {
      return () => clearTimeout(syncTimer);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return () => clearTimeout(syncTimer);
    }

    let width = 0;
    let height = 0;
    let drops: number[] = [];
    let rafId: number | null = null;
    let lastFrameTime = 0;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    // Scroll-velocity coupling state
    let lastScrollY = window.scrollY;
    let lastScrollTime = performance.now();
    let velocityBoost = 0;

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
      if (
        document.hidden ||
        isPausedRef.current ||
        reducedMotionQuery.matches
      ) {
        rafId = null;
        return;
      }

      const dynamicInterval = Math.max(
        15,
        BASE_FRAME_INTERVAL_MS - velocityBoost * 8,
      );

      if (timestamp - lastFrameTime >= dynamicInterval) {
        lastFrameTime = timestamp;

        velocityBoost *= 0.9;
        if (velocityBoost < 0.02) velocityBoost = 0;

        const isLight = themeModeRef.current === "light";

        if (isLight) {
          const trailAlpha = velocityBoost > 0.2 ? 0.2 : 0.15;
          ctx.fillStyle = `rgba(250, 250, 250, ${trailAlpha})`;
          ctx.fillRect(0, 0, width, height);

          const ink = Math.max(115, Math.round(165 - velocityBoost * 18));
          ctx.fillStyle = `rgb(${ink}, ${ink}, ${ink + 4})`;
        } else {
          const trailAlpha = velocityBoost > 0.2 ? 0.14 : 0.1;
          ctx.fillStyle = `rgba(5, 5, 5, ${trailAlpha})`;
          ctx.fillRect(0, 0, width, height);

          const shade = Math.min(125, Math.round(85 + velocityBoost * 18));
          ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
        }

        ctx.font = `${FONT_SIZE}px monospace`;

        const step = 1 + velocityBoost * 0.42;

        for (let i = 0; i < drops.length; i++) {
          const text = CHARS[Math.floor(Math.random() * CHARS.length)];
          ctx.fillText(text, i * FONT_SIZE, Math.floor(drops[i]) * FONT_SIZE);

          if (drops[i] * FONT_SIZE > height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i] += step;
        }
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (
        rafId === null &&
        !document.hidden &&
        !isPausedRef.current &&
        !reducedMotionQuery.matches
      ) {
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

    const handleScroll = () => {
      const now = performance.now();
      const dt = Math.max(16, now - lastScrollTime);
      const dy = Math.abs(window.scrollY - lastScrollY);

      lastScrollY = window.scrollY;
      lastScrollTime = now;

      const pxPerMs = dy / dt;
      const targetBoost = Math.min(2.2, pxPerMs * 0.85);
      if (targetBoost > velocityBoost) {
        velocityBoost = targetBoost;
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
      setIsReducedMotion(event.matches);
      if (event.matches) {
        stopLoop();
        ctx.clearRect(0, 0, width, height);
      } else {
        configureCanvas();
        startLoop();
      }
    };

    const handleCustomToggle = (event: Event) => {
      const nextPaused = (event as CustomEvent<boolean>).detail;
      isPausedRef.current = nextPaused;
      if (nextPaused) {
        stopLoop();
        ctx.clearRect(0, 0, width, height);
      } else {
        configureCanvas();
        startLoop();
      }
    };

    // Synchronous clear on theme flip so ViewTransition captures a clean canvas
    const handleThemeChange = (event: Event) => {
      const nextTheme = (event as CustomEvent<PortfolioTheme>).detail;
      themeModeRef.current = nextTheme;
      ctx.clearRect(0, 0, width, height);
    };

    if (!initialPaused && !reducedMotionQuery.matches) {
      startLoop();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("sd:matrix-toggle", handleCustomToggle);
    window.addEventListener("sd:theme-change", handleThemeChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      clearTimeout(syncTimer);
      stopLoop();
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("sd:matrix-toggle", handleCustomToggle);
      window.removeEventListener("sd:theme-change", handleThemeChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
    };
  }, []);

  const toggleAmbientMatrix = () => {
    const nextPaused = !isPaused;
    setIsPaused(nextPaused);
    window.sessionStorage.setItem(
      STORAGE_KEY,
      nextPaused ? "paused" : "active",
    );
    window.dispatchEvent(
      new CustomEvent<boolean>("sd:matrix-toggle", { detail: nextPaused }),
    );
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`fixed inset-0 z-0 h-full w-full pointer-events-none transition-opacity duration-500 mask-matrix-vignette ${
          isPaused || isReducedMotion ? "opacity-0" : "opacity-40"
        }`}
      />

      {!isReducedMotion && (
        <button
          type="button"
          onClick={toggleAmbientMatrix}
          aria-pressed={!isPaused}
          aria-label={
            isPaused
              ? "Enable ambient digital rain background"
              : "Pause ambient digital rain background"
          }
          className="fixed bottom-5 right-5 z-40 hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/80 bg-surface/85 backdrop-blur-md text-[10px] font-mono tracking-[0.16em] uppercase text-muted hover:text-foreground hover:border-muted transition-colors shadow-lg"
        >
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              isPaused ? "bg-zinc-500" : "bg-emerald-500"
            }`}
          />
          <span>Matrix: {isPaused ? "Off" : "Live"}</span>
        </button>
      )}
    </>
  );
}
