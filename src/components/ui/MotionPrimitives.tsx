"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  inView?: boolean;
}

export function FadeIn({
  children,
  className,
  delay = 0,
  y = 20,
  inView = true,
}: FadeInProps) {
  if (!inView) {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  inView?: boolean;
}

export function StaggerGroup({
  children,
  className,
  stagger = 0.12,
  delayChildren = 0,
  inView = true,
}: StaggerGroupProps) {
  const variants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren },
    },
  };

  if (!inView) {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}

export function ParallaxLayer({
  children,
  className,
  from = "0%",
  to = "-25%",
}: {
  children: ReactNode;
  className?: string;
  from?: string;
  to?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [from, to]);

  return (
    <div ref={containerRef} className={className}>
      <motion.div style={{ y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

export function ParallaxCardShell({
  media,
  mediaWrapperClassName = "h-48 w-full border-b border-border relative overflow-hidden bg-surface-sunken",
  beam = false,
  children,
  className = "",
}: {
  media: ReactNode;
  mediaWrapperClassName?: string;
  beam?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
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

  return (
    <motion.article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      variants={staggerItemVariants}
      className={`spotlight-card ${beam ? "conic-border-beam" : ""} ${className}`.trim()}
    >
      <div className={mediaWrapperClassName}>
        <motion.div
          style={{ y: imageY }}
          className="absolute inset-x-0 -top-[16%] -bottom-[16%] w-full"
        >
          {media}
        </motion.div>
      </div>
      {children}
    </motion.article>
  );
}

export function TypewriterText({
  text,
  startDelayMs = 450,
  charIntervalMs = 45,
  className,
}: {
  text: string;
  startDelayMs?: number;
  charIntervalMs?: number;
  className?: string;
}) {
  const [charCount, setCharCount] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const immediateTimer = setTimeout(() => {
        setCharCount(text.length);
        setShowCursor(false);
      }, 0);
      return () => clearTimeout(immediateTimer);
    }

    let intervalId: ReturnType<typeof setInterval> | null = null;
    let hideCursorTimer: ReturnType<typeof setTimeout> | null = null;

    const startTimer = setTimeout(() => {
      let current = 0;
      intervalId = setInterval(() => {
        current += 1;
        setCharCount(current);

        if (current >= text.length) {
          if (intervalId) clearInterval(intervalId);
          hideCursorTimer = setTimeout(() => {
            setShowCursor(false);
          }, 200);
        }
      }, charIntervalMs);
    }, startDelayMs);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
      if (hideCursorTimer) clearTimeout(hideCursorTimer);
    };
  }, [text, startDelayMs, charIntervalMs]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex items-center flex-wrap">
        <span>{text.slice(0, charCount)}</span>
        {showCursor && (
          <span className="inline-block w-[3px] h-[24px] md:h-[30px] bg-muted ml-1" />
        )}
      </span>
    </span>
  );
}
