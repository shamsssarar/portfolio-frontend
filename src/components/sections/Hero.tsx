"use client";

import { motion, Variants } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Clean, custom SVG components to replace the removed Lucide brand icons
const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect width="4" height="12" x="2" y="9"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function Hero() {
  // Master container for the initial fade-ups
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  // Typewriter Variables
  const titleText = "Full-Stack Software Engineer";

  const typewriterContainer: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05, // Speed of typing
        delayChildren: 0.8, // Wait for the name to fade in first
      },
    },
  };

  const letterVariants: Variants = {
    hidden: { opacity: 0, y: 5 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.1 }, // Snap each letter into place
    },
  };

  // Elements that appear AFTER the typewriter finishes
  const delayedFadeIn: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: 2.2, ease: "easeOut" }, // 2.2s waits for the typing to finish
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left Column: Text Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6 z-20"
        >
          <div>
            <motion.span
              variants={itemVariants}
              className="text-muted text-sm md:text-base font-mono tracking-wider uppercase mb-2 block"
            >
              Based in Dhaka, BD
            </motion.span>
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground"
            >
              Shams Sarar<span className="text-muted">.</span>
            </motion.h1>

            {/* THE TYPEWRITER EFFECT */}
            <motion.h2
              variants={typewriterContainer}
              className="text-2xl md:text-3xl font-medium text-muted mt-3 flex items-center flex-wrap"
            >
              {titleText.split("").map((char, index) => (
                <motion.span key={index} variants={letterVariants}>
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
              {/* Blinking Cursor */}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 0.9,
                  ease: "easeInOut",
                }}
                className="inline-block w-[3px] h-[24px] md:h-[30px] bg-muted ml-1"
              />
            </motion.h2>
          </div>

          <motion.p
            variants={delayedFadeIn}
            className="text-muted text-base md:text-lg max-w-md leading-relaxed"
          >
            I architect scalable web applications using Next.js, TypeScript, and
            Prisma. Combining analytical logic with clean, modern design to
            solve complex business problems.
          </motion.p>

          <motion.div
            variants={delayedFadeIn}
            className="flex flex-wrap items-center gap-4 mt-2"
          >
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 px-6 py-3 bg-foreground text-background font-medium rounded-md hover:bg-muted transition-colors duration-300"
            >
              <Download
                size={18}
                className="group-hover:-translate-y-1 transition-transform duration-300"
              />
              Download Resume
            </a>
            <Link
              href="#projects"
              className="group flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded-md hover:border-muted transition-colors duration-300"
            >
              View Work
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
          </motion.div>

          <motion.div
            variants={delayedFadeIn}
            className="flex items-center gap-6 mt-4"
          >
            <a
              href="https://github.com/shamsssarar"
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-foreground hover:-translate-y-1 transition-all duration-300"
            >
              <GithubIcon />
              <span className="sr-only">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/shamss-sarar-6652902a7/"
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-foreground hover:-translate-y-1 transition-all duration-300"
            >
              <LinkedinIcon />
              <span className="sr-only">LinkedIn</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Visual/Image Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-border to-transparent rounded-full blur-3xl opacity-20 animate-pulse"></div>

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-72 h-72 md:w-[400px] md:h-[450px] rounded-2xl overflow-hidden border border-border bg-[#0a0a0a] z-10 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
          >
            <Image
              src="/profile-transparent.png"
              alt="Shams Sarar"
              fill
              priority
              sizes="(max-width: 768px) 288px, 400px"
              className="object-cover object-center scale-[1.05] bg-transparent"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
