"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function HeroChoreography({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
        });

        tl.from("[data-hero-badge]", {
          yPercent: 115,
          opacity: 0,
          duration: 0.55,
        })
          .from(
            "[data-hero-word]",
            {
              yPercent: 112,
              rotate: 1.5,
              duration: 0.78,
              stagger: 0.08,
            },
            0.06,
          )
          .from(
            "[data-hero-portrait-shell]",
            {
              clipPath: "inset(12% 12% 12% 12%)",
              opacity: 0,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "clipPath",
            },
            0.12,
          )
          .from(
            "[data-hero-portrait-img]",
            {
              scale: 1.1,
              duration: 1.05,
              ease: "power3.out",
            },
            0.12,
          )
          .from(
            "[data-hero-reticle]",
            {
              scale: 0.88,
              opacity: 0,
              duration: 0.6,
              stagger: 0.04,
              ease: "power2.out",
            },
            0.22,
          )
          .from(
            ["[data-hero-bio]", "[data-hero-actions]", "[data-hero-socials]"],
            {
              y: 18,
              opacity: 0,
              duration: 0.6,
              stagger: 0.09,
              ease: "power3.out",
            },
            0.34,
          );
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return <div ref={scopeRef}>{children}</div>;
}
