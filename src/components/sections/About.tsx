"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { Code2, Database, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Architecture",
    icon: <Code2 className="text-muted" size={20} />,
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend & Database",
    icon: <Database className="text-muted" size={20} />,
    skills: ["Node.js", "Express", "PostgreSQL", "Prisma ORM", "RESTful APIs"],
  },
  {
    title: "Tools & Deployment",
    icon: <Wrench className="text-muted" size={20} />,
    skills: ["Git", "Vercel", "Postman", "Linux", "Docker (Familiar)"],
  },
];

export default function About() {
  const sectionRef = useRef(null);
  
  // Track scroll for the background parallax effect
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // The background element will move up substantially (-150px) as you scroll down
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section ref={sectionRef} id="about" className="py-24 px-6 border-t border-border/50 relative overflow-hidden">
      
      {/* MASSIVE BACKGROUND PARALLAX ELEMENT */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute right-[-10%] top-[20%] text-border opacity-5 pointer-events-none -z-10"
      >
        <svg width="800" height="800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="3" y1="9" x2="21" y2="9"></line>
          <line x1="9" y1="21" x2="9" y2="9"></line>
        </svg>
      </motion.div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            The Architecture of Logic<span className="text-muted">.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left Column: The Narrative */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col gap-6 text-muted text-base md:text-lg leading-relaxed"
          >
            <motion.p variants={itemVariants}>
              My journey into software engineering isn't a standard bootcamp story. Grounded in the rigorous logic of a BSc in Mathematics, I approach web development as an exercise in complex problem-solving and systematic architecture.
            </motion.p>
            <motion.p variants={itemVariants}>
              Beyond writing code, I founded and actively manage an educational institution, leading a team to teach young minds academics, robotics, and coding. This dual experience bridges the gap between technical execution and business reality. I don't just build features; I understand organizational needs, manage teams, and deliver products that actually scale.
            </motion.p>
            <motion.p variants={itemVariants}>
              Whether I am designing a complex relational database schema with Prisma, managing institutional operations, or maintaining the strict discipline of my daily fitness training, my methodology remains the same: analyze, strategize, and execute with consistency.
            </motion.p>
          </motion.div>

          {/* Right Column: Skills Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col gap-6"
          >
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-6 rounded-xl border border-border bg-[#0a0a0a]/80 backdrop-blur-sm hover:border-muted transition-colors duration-300 shadow-xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  {category.icon}
                  <h3 className="text-lg font-medium text-foreground">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 text-sm font-medium bg-background border border-border rounded-full text-muted hover:text-foreground hover:border-muted transition-colors duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}