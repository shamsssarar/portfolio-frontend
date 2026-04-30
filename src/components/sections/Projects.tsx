"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { ExternalLink, ArrowRight, Server } from "lucide-react";
import Link from "next/link";

// Custom GitHub Icon
const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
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

const projectsData = [
  {
    id: "foodhub",
    title: "FoodHub Architecture",
    description:
      "A comprehensive food delivery backend featuring secure user authentication, complex relational order management, and real-time database updates.",
    techStack: ["Next.js", "Express", "Prisma", "PostgreSQL"],
    githubLink: "https://github.com/shamsssarar/foodhub-frontend",
    liveLink: "https://foodhub-client-mu.vercel.app/",
  },
  {
    id: "vehicle-rental",
    title: "Vehicle Rental System",
    description:
      "A scalable rental management platform handling inventory tracking, booking logic, and secure payment workflows deployed via Vercel and Neon.",
    techStack: ["TypeScript", "Node.js", "Prisma", "Express"],
    githubLink: "https://github.com/shamsssarar/Vehicle-Rental-System",
    liveLink: "https://vehicles-system.vercel.app/",
  },
  {
    id: "aims-nation",
    title: "AiMS Nation",
    description:
      "An internal management system designed for an educational institution to track student progress, academic schedules, and robotics coursework.",
    techStack: ["Next.js", "Tailwind CSS", "PostgreSQL", "Prisma"],
    githubLink: "https://github.com/shamsssarar/frontend-aims_nation",
    liveLink: "https://aims-nation-frontend.vercel.app/",
  },
];

// Extracted Card Component for Individual Parallax Tracking
const ProjectCard = ({ project, index }: { project: any; index: number }) => {
  const cardRef = useRef(null);

  // Track this specific card's position on the screen
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Translate the background visual slightly as the card scrolls
  // It moves from -20% to 20% on the Y axis
  const imageY = useTransform(scrollYProgress, [0, 1], ["-40%", "40%"]);

  return (
    <motion.div
      ref={cardRef}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: "easeOut" },
        },
      }}
      className="relative group flex flex-col justify-between rounded-xl border border-border bg-[#0a0a0a] overflow-hidden hover:border-muted transition-all duration-500 hover:-translate-y-2 shadow-lg"
    >
      {/* Top half: Conceptual Image Container */}
      <div className="h-48 w-full border-b border-border relative overflow-hidden bg-[#050505]">
        {/* PARALLAX ELEMENT: Now massively taller so it has room to scroll */}
        <motion.div
          style={{ y: imageY }}
          className="absolute inset-x-0 -top-[50%] -bottom-[50%] flex items-center justify-center opacity-40 group-hover:opacity-100 transition-opacity duration-500"
        >
          {/* TEXTURE ADDED: A subtle dot grid so your eyes can perceive the scrolling movement */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, #333 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          ></div>

          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/80 to-transparent z-10"></div>

          {/* Made the icon slightly brighter so it stands out against the new grid */}
          <Server
            className="text-muted group-hover:text-foreground transition-colors duration-500 relative z-20"
            size={64}
            strokeWidth={1}
          />
        </motion.div>
      </div>

      {/* Bottom half: Content */}
      <div className="p-6 flex flex-col flex-grow bg-[#0a0a0a] z-20 relative">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
          <div className="flex gap-3">
            <a
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-foreground transition-colors z-30 relative"
            >
              <GithubIcon />
            </a>
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-foreground transition-colors z-30 relative"
            >
              <ExternalLink size={20} />
            </a>
          </div>
        </div>

        <p className="text-sm text-muted mb-6 flex-grow leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech: string, i: number) => (
            <span
              key={i}
              className="text-xs font-mono px-2 py-1 bg-background border border-border rounded text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.id}`}
          className="flex items-center gap-2 text-sm font-medium text-foreground group/btn w-fit z-30 relative"
        >
          View Full Architecture
          <ArrowRight
            size={16}
            className="group-hover/btn:translate-x-1 transition-transform duration-300"
          />
        </Link>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 border-t border-border/50 relative z-10"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Featured Engineering<span className="text-muted">.</span>
            </h2>
            <p className="text-muted mt-4 max-w-2xl text-base md:text-lg">
              Showcasing full-stack architectures, focusing on strict TypeScript
              implementation, robust Prisma schemas, and seamless UI
              integration.
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
