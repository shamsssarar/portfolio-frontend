"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ProjectsDeck({ children }: { children: ReactNode }) {
  const deckRef = useRef<HTMLDivElement>(null);
  const progressReadoutRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Scrubbed section progress bar & numeric telemetry readout
        gsap.fromTo(
          "[data-projects-scrub-fill]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: deckRef.current,
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.4,
              onUpdate: (self) => {
                if (progressReadoutRef.current) {
                  const pct = Math.round(self.progress * 100)
                    .toString()
                    .padStart(3, "0");
                  progressReadoutRef.current.textContent = `${pct}%`;
                }
              },
            },
          },
        );

        // Scrubbed counter-parallax inside each project media viewport
        const mediaNodes = gsap.utils.toArray<HTMLElement>(
          "[data-project-parallax-media]",
        );
        mediaNodes.forEach((node) => {
          gsap.fromTo(
            node,
            { yPercent: -10, scale: 1.05 },
            {
              yPercent: 10,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: node.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.55,
              },
            },
          );
        });
      });

      // Desktop differential scrubbed depth choreography
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-bento-flagship]",
            { y: 44, scale: 0.968, opacity: 0.72 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "[data-bento-flagship]",
                start: "top 88%",
                end: "top 42%",
                scrub: 0.6,
              },
            },
          );

          const secondaryCards = gsap.utils.toArray<HTMLElement>(
            "[data-bento-secondary]",
          );
          secondaryCards.forEach((card, index) => {
            gsap.fromTo(
              card,
              {
                y: index === 0 ? 52 : 84,
                scale: 0.962,
                opacity: 0.68,
              },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 92%",
                  end: "top 46%",
                  scrub: 0.65,
                },
              },
            );
          });
        },
      );

      return () => mm.revert();
    },
    { scope: deckRef },
  );

  return (
    <div ref={deckRef}>
      {/* Live Scrubbed Telemetry HUD above Bento Grid */}
      <div
        aria-hidden="true"
        className="flex items-center justify-between gap-4 mb-6 px-3.5 py-2 rounded-lg border border-border/70 bg-[#0a0a0a]/75 backdrop-blur-sm"
      >
        <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-muted">
          Architecture Matrix // 03 Systems Indexed
        </span>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block w-28 h-[3px] rounded-full bg-border overflow-hidden">
            <div
              data-projects-scrub-fill
              className="h-full w-full bg-foreground origin-left scale-x-0"
            />
          </div>
          <span
            ref={progressReadoutRef}
            className="text-[11px] font-mono tabular-nums text-foreground"
          >
            000%
          </span>
        </div>
      </div>

      {children}
    </div>
  );
}

export function ScrubbedCardSurface({
  children,
  media,
  mediaWrapperClassName,
  beam = false,
  className = "",
  dataAttr,
}: {
  children: ReactNode;
  media: ReactNode;
  mediaWrapperClassName: string;
  beam?: boolean;
  className?: string;
  dataAttr: "flagship" | "secondary";
}) {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spotlight-x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--spotlight-y",
      `${event.clientY - rect.top}px`,
    );
  };

  const attrProps =
    dataAttr === "flagship"
      ? { "data-bento-flagship": "" }
      : { "data-bento-secondary": "" };

  return (
    <article
      {...attrProps}
      onPointerMove={handlePointerMove}
      className={`spotlight-card will-change-transform ${beam ? "conic-border-beam" : ""} ${className}`.trim()}
    >
      <div className={mediaWrapperClassName}>
        <div
          data-project-parallax-media
          className="absolute inset-x-0 -top-[12%] -bottom-[12%] w-full will-change-transform"
        >
          {media}
        </div>
      </div>
      {children}
    </article>
  );
}
