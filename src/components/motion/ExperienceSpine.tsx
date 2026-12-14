"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ExperienceSpine({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Scrub the SVG circuit beam & travelling signal node down the timeline rail
        const spineTl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 65%",
            scrub: 0.45,
          },
        });

        spineTl
          .fromTo(
            "[data-circuit-progress]",
            { scaleY: 0 },
            { scaleY: 1, ease: "none", duration: 1 },
            0,
          )
          .fromTo(
            "[data-circuit-head]",
            { top: "0%" },
            { top: "100%", ease: "none", duration: 1 },
            0,
          );

        // Illuminate each milestone junction & card as the circuit reaches it
        const items = gsap.utils.toArray<HTMLElement>("[data-experience-item]");
        items.forEach((item) => {
          const dot = item.querySelector("[data-experience-dot]");
          const card = item.querySelector("[data-experience-card]");

          if (card) {
            gsap.fromTo(
              card,
              { y: 32, opacity: 0.55 },
              {
                y: 0,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: item,
                  start: "top 85%",
                  end: "top 52%",
                  scrub: 0.5,
                },
              },
            );
          }

          if (dot) {
            ScrollTrigger.create({
              trigger: item,
              start: "top 66%",
              onEnter: () => dot.setAttribute("data-active", "true"),
              onLeaveBack: () => dot.removeAttribute("data-active"),
            });
          }
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="relative pl-9 md:pl-14">
      {/* Vertical Schematic Circuit Rail */}
      <div
        aria-hidden="true"
        className="absolute left-3 md:left-5 top-2 bottom-2 w-[2px] bg-border/80"
      >
        {/* Scrubbed Illuminated Vector Beam */}
        <div
          data-circuit-progress
          className="w-full h-full origin-top scale-y-0 bg-gradient-to-b from-muted via-foreground to-accent shadow-[0_0_12px_rgba(255,255,255,0.45)]"
        />

        {/* Travelling Signal Pulse Head */}
        <span
          data-circuit-head
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 top-0 w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_14px_rgba(255,255,255,0.9)]"
        />
      </div>

      {children}
    </div>
  );
}
