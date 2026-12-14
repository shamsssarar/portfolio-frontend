"use client";
import Link from "next/link";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Single source of truth for pacing & 3D Rolodex geometry.
 * Automatically scales to any number of projects (N = 1, 2, 3, 10+).
 */
const DECK_CONFIG = {
  introStart: -0.55,
  // Pacing (in viewport heights)
  introFlipVh: 70, // Scroll distance for the 3D transition from intro to first card
  holdVh: 100, // Scroll distance EACH card stays 100% upright
  flipVh: 85, // Scroll distance for the 3D transition between cards
  scrub: 0.15, // Catch-up smoothing in seconds (lower = tighter lock)

  // Waiting stack (cards behind the active card)
  peekGapY: 85, // Vertical offset per stacked card (overcomes 3D drop)
  depthStepZ: 35, // Z-depth push per stacked card
  leanBackDeg: 12, // Backward tilt per stacked card
  maxLeanBackDeg: 24,
  scaleStep: 0.04,
  minScale: 0.88,
  opacityStep: 0.15,
  minOpacity: 0.65,
  maxVisibleBehind: 3,

  // Exiting card (active card tipping forward toward the viewer)
  exitDropY: 130,
  exitPushZ: 70,
  exitTiltDeg: 55,
  maxExitTiltDeg: 65,
} as const;

const flipEase = gsap.parseEase("power1.inOut");

/**
 * Computes total physical scroll travel (excluding the 100vh sticky viewport)
 * so every card has identical hold & flip pacing regardless of project count.
 */
function getDeckScrollMetrics(count: number) {
  const safeCount = Math.max(count, 1);
  const cycleVh = DECK_CONFIG.holdVh + DECK_CONFIG.flipVh;
  const travelVh =
    DECK_CONFIG.introFlipVh +
    safeCount * DECK_CONFIG.holdVh +
    Math.max(safeCount - 1, 0) * DECK_CONFIG.flipVh;

  return {
    cycleVh,
    travelVh,
    totalHeightVh: 100 + travelVh, // 100vh sticky viewport + actual scroll travel
  };
}

/**
 * Maps linear scroll progress (0 -> 1) into a piecewise staircase:
 * [Hold 0] -> Flip -> [Hold 1] -> Flip -> ... -> [Hold N-1]
 */
function getActiveIndexWithDwell(progress: number, count: number): number {
  if (count <= 1) return 0;

  const { cycleVh, travelVh } = getDeckScrollMetrics(count);
  const pos = gsap.utils.clamp(0, travelVh, progress * travelVh);
  if (pos < DECK_CONFIG.introFlipVh) {
    const rawIntro = pos / DECK_CONFIG.introFlipVh;
    return DECK_CONFIG.introStart * (1 - flipEase(rawIntro));
  }
  const deckPos = pos - DECK_CONFIG.introFlipVh;
  const cardIndex = Math.min(Math.floor(deckPos / cycleVh), count - 1);
  const inCycle = deckPos - cardIndex * cycleVh;

  // Inside this card's hold zone (or on the final card) -> stay completely upright
  if (cardIndex === count - 1 || inCycle <= DECK_CONFIG.holdVh) {
    return cardIndex;
  }

  // Inside the flip zone -> smoothly ease from cardIndex -> cardIndex + 1
  const rawFlip = (inCycle - DECK_CONFIG.holdVh) / DECK_CONFIG.flipVh;
  return cardIndex + flipEase(rawFlip);
}

/**
 * Returns the exact scroll progress (0 -> 1) at the center of card `index`'s hold zone.
 */
function getCardCenterProgress(index: number, count: number): number {
  if (count <= 1) return 0;
  const { cycleVh, travelVh } = getDeckScrollMetrics(count);
  const targetPos =
    DECK_CONFIG.introFlipVh + index * cycleVh + DECK_CONFIG.holdVh * 0.5;
  return gsap.utils.clamp(0, 1, targetPos / travelVh);
}
interface DeckProjectItem {
  id: string;
  title: string;
}
interface ProjectsDeckProps {
  children: ReactNode;
  projects: DeckProjectItem[];
}

export function ProjectsDeck({ children, projects }: ProjectsDeckProps) {
  const totalProjects = projects.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const lastActiveRef = useRef<number>(0);

  // Only triggers a re-render when the active card index changes (0 -> 1 -> 2)
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollToCard = (index: number) => {
    if (!triggerRef.current || totalProjects <= 1) return;
    const clamped = gsap.utils.clamp(0, totalProjects - 1, index);
    const targetProgress = getCardCenterProgress(clamped, totalProjects);
    const targetScroll =
      triggerRef.current.start +
      targetProgress * (triggerRef.current.end - triggerRef.current.start);

    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop-only Sticky 3D Rolodex (>= 1024px) — zero GSAP pin: true
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>("[data-carousel-card]");
          if (cards.length === 0) return;

          const count = cards.length;

          const layoutCards = (activeIndex: number) => {
            cards.forEach((card, i) => {
              const offset = i - activeIndex; // > 0 waiting behind, 0 active, < 0 tipping forward
              const isCenter = Math.abs(offset) < 0.35;

              if (offset >= 0) {
                const isVisible = offset <= DECK_CONFIG.maxVisibleBehind + 0.5;

                gsap.set(card, {
                  y: -offset * DECK_CONFIG.peekGapY,
                  z: -offset * DECK_CONFIG.depthStepZ,
                  rotateX: Math.min(
                    offset * DECK_CONFIG.leanBackDeg,
                    DECK_CONFIG.maxLeanBackDeg,
                  ),
                  scale: Math.max(
                    DECK_CONFIG.minScale,
                    1 - offset * DECK_CONFIG.scaleStep,
                  ),
                  opacity: isVisible ? 1 : 0,
                  filter: `brightness(${Math.max(0.88, 1 - offset * 0.05)})`,
                  zIndex: Math.round(30 - offset * 10),
                  visibility: isVisible ? "visible" : "hidden",
                  pointerEvents: isVisible ? "auto" : "none",
                });
              } else {
                const exit = Math.abs(offset);
                const opacity = gsap.utils.clamp(0, 1, 1 - exit * 1.25);
                const isVisible = opacity > 0.01;

                gsap.set(card, {
                  y: exit * DECK_CONFIG.exitDropY,
                  z: exit * DECK_CONFIG.exitPushZ,
                  rotateX: -Math.min(
                    exit * DECK_CONFIG.exitTiltDeg,
                    DECK_CONFIG.maxExitTiltDeg,
                  ),
                  scale: 1 + exit * 0.03,
                  opacity,
                  filter: "brightness(1)",
                  zIndex: Math.round(40 - exit * 5),
                  visibility: isVisible ? "visible" : "hidden",
                  pointerEvents: isCenter ? "auto" : "none",
                });
              }

              card.dataset.active = isCenter ? "true" : "false";
            });
          };

          // Initial resting frame: all cards leaned back cleanly
          layoutCards(DECK_CONFIG.introStart);

          const st = ScrollTrigger.create({
            trigger: trackRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: DECK_CONFIG.scrub,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const activeIndex = getActiveIndexWithDwell(self.progress, count);
              layoutCards(activeIndex);

              if (progressBarRef.current) {
                gsap.set(progressBarRef.current, { scaleX: self.progress });
              }

              const nextIdx = gsap.utils.clamp(
                0,
                count - 1,
                Math.round(activeIndex),
              );
              if (nextIdx !== lastActiveRef.current) {
                lastActiveRef.current = nextIdx;
                setActiveIdx(nextIdx);
              }
            },
          });

          triggerRef.current = st;

          // Clicking any peeking card scrolls smoothly to the center of its hold zone
          const clickHandlers: Array<() => void> = [];
          cards.forEach((card, i) => {
            const onCardClick = (e: MouseEvent) => {
              if (card.dataset.active === "true") return;
              e.preventDefault();
              e.stopPropagation();
              scrollToCard(i);
            };

            card.addEventListener("click", onCardClick, true);
            clickHandlers.push(() =>
              card.removeEventListener("click", onCardClick, true),
            );
          });

          return () => {
            clickHandlers.forEach((cleanup) => cleanup());
            cards.forEach((card) => gsap.set(card, { clearProps: "all" }));
            triggerRef.current = null;
          };
        },
      );

      return () => mm.revert();
    },
    { scope: trackRef, dependencies: [totalProjects] },
  );

  const formattedTotal = String(totalProjects).padStart(2, "0");
  const formattedCurrent = String(activeIdx + 1).padStart(2, "0");
  const { totalHeightVh } = getDeckScrollMetrics(totalProjects);

  return (
    <div
      ref={trackRef}
      className="relative w-full"
      style={{
        ["--deck-height" as string]: `${totalHeightVh}vh`,
      }}
    >
      <div className="lg:h-[var(--deck-height)]">
        <div className="lg:sticky lg:top-0 lg:h-screen lg:pt-20 lg:flex lg:flex-col lg:justify-center lg:overflow-x-clip">
          {/* Interactive Deck Control Rail (desktop only) */}
          <nav
            aria-label="Featured projects navigation"
            className="hidden lg:flex items-center justify-between gap-3 w-full max-w-[700px] xl:max-w-[760px] mx-auto mb-4 px-2 py-1.5 rounded-xl border border-border/80 dark:border-white/10 bg-surface/80 backdrop-blur-md shadow-sm relative overflow-hidden z-50 shrink-0"
          >
            {/* Interactive Project Switcher Pills */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {projects.map((project, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => scrollToCard(idx)}
                    aria-current={isActive ? "true" : undefined}
                    className={[
                      "inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer shrink-0",
                      isActive
                        ? "bg-foreground text-background shadow-sm"
                        : "text-muted hover:text-foreground hover:bg-background/70",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "font-mono text-[10px] tabular-nums",
                        isActive ? "opacity-75" : "opacity-50",
                      ].join(" ")}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate max-w-[140px]">
                      {project.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Controls: Counter + Prev/Next Steppers */}
            <div className="flex items-center gap-2 shrink-0 pl-2 border-l border-border/70 dark:border-white/10">
              <span className="text-[11px] font-mono tabular-nums text-muted px-1">
                <span className="text-foreground font-medium">
                  {formattedCurrent}
                </span>
                <span className="opacity-40 mx-1">/</span>
                {formattedTotal}
              </span>

              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => scrollToCard(activeIdx - 1)}
                  disabled={activeIdx === 0}
                  aria-label="Previous project"
                  className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-background/80 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCard(activeIdx + 1)}
                  disabled={activeIdx === totalProjects - 1}
                  aria-label="Next project"
                  className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-background/80 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

            {/* Integrated Hairline Scroll Progress Bar */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[1.5px] bg-border/40 dark:bg-white/5"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full bg-foreground/70 dark:bg-white/70 origin-left scale-x-0"
              />
            </div>
          </nav>

          {/* 3D Stage */}
          <div
            className="relative flex flex-col gap-6 lg:grid lg:grid-cols-1 lg:grid-rows-1 lg:gap-0 lg:place-items-center lg:h-[520px] lg:mt-14 lg:w-full"
            style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
const MAX_TILT_Y = 2.5; // degrees left/right
const MAX_TILT_X = 2.0; // degrees up/down

const RETICLE_CORNERS = [
  "top-3 left-3 border-t-[1.5px] border-l-[1.5px] rounded-tl-[3px] group-data-[active=true]:group-hover:top-2.5 group-data-[active=true]:group-hover:left-2.5",
  "top-3 right-3 border-t-[1.5px] border-r-[1.5px] rounded-tr-[3px] group-data-[active=true]:group-hover:top-2.5 group-data-[active=true]:group-hover:right-2.5",
  "bottom-3 left-3 border-b-[1.5px] border-l-[1.5px] rounded-bl-[3px] group-data-[active=true]:group-hover:bottom-2.5 group-data-[active=true]:group-hover:left-2.5",
  "bottom-3 right-3 border-b-[1.5px] border-r-[1.5px] rounded-br-[3px] group-data-[active=true]:group-hover:bottom-2.5 group-data-[active=true]:group-hover:right-2.5",
] as const;

export function CarouselCardSurface({
  children,
  href,
  media,
  title,
  className = "",
}: {
  children: ReactNode;
  media: ReactNode;
  className?: string;
  href: string;
  title: string;
}) {
  const shellRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const shell = shellRef.current;
    if (!shell) return;

    // Measure outer <article> so 3D tilt on the inner shell never causes edge jitter
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    shell.style.setProperty("--spotlight-x", `${x}px`);
    shell.style.setProperty("--spotlight-y", `${y}px`);

    if (
      event.pointerType === "mouse" &&
      event.currentTarget.dataset.active === "true"
    ) {
      const normX = (x / rect.width) * 2 - 1;
      const normY = (y / rect.height) * 2 - 1;

      const tiltY = gsap.utils.clamp(
        -MAX_TILT_Y,
        MAX_TILT_Y,
        normX * MAX_TILT_Y,
      );
      const tiltX = gsap.utils.clamp(
        -MAX_TILT_X,
        MAX_TILT_X,
        -normY * MAX_TILT_X,
      );

      shell.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
      shell.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    }
  };

  const handlePointerLeave = () => {
    const shell = shellRef.current;
    if (!shell) return;
    shell.style.setProperty("--tilt-x", "0deg");
    shell.style.setProperty("--tilt-y", "0deg");
  };

  return (
    /* Outer GSAP Shell: owns scroll-driven 3D Rolodex transforms exclusively */
    <article
      data-carousel-card
      data-active="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transformStyle: "preserve-3d" }}
      className={[
        "group relative will-change-transform cursor-pointer",
        "lg:col-start-1 lg:row-start-1 lg:w-[700px] xl:w-[760px] lg:h-[470px] lg:origin-bottom [backface-visibility:hidden]",
        className,
      ].join(" ")}
    >
      {/* Inner Visual Slab: owns border beam, spotlight, micro-tilt, and reticle brackets */}
      <div
        ref={shellRef}
        className={[
          "rolodex-tilt-shell spotlight-card conic-border-beam relative h-full w-full",
          "grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden",
          "shadow-[0_20px_50px_-14px_rgba(0,0,0,0.2)] dark:shadow-[0_-12px_30px_-8px_rgba(0,0,0,0.9),0_28px_70px_-14px_rgba(0,0,0,0.95)]",
        ].join(" ")}
      >
        {/* Full-card click target */}
        <Link
          href={href}
          aria-label={`Inspect ${title} architecture`}
          className="absolute inset-0 z-20 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
        />

        {/* Specular top rim so stacked UNO cards stay crisp in dark mode */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/30 dark:via-white/50 to-transparent z-30"
        />

        {/* 4 Expanding Corner Reticle Brackets (active card hover only) */}
        {RETICLE_CORNERS.map((cornerClasses, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className={[
              "pointer-events-none absolute h-2.5 w-2.5 opacity-0 z-30",
              "border-foreground/45 dark:border-white/55 transition-all duration-300 ease-out",
              "group-data-[active=true]:group-hover:opacity-100 group-data-[active=true]:group-hover:h-4 group-data-[active=true]:group-hover:w-4",
              cornerClasses,
            ].join(" ")}
          />
        ))}

        {/* Media Column */}
        <div className="lg:col-span-6 min-h-[230px] sm:min-h-[270px] lg:min-h-full w-full border-b lg:border-b-0 lg:border-r border-border dark:border-white/10 relative overflow-hidden bg-surface-sunken flex flex-col">
          {media}
        </div>

        {children}
      </div>
    </article>
  );
}
