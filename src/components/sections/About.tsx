import { Code2, Database, Wrench } from "lucide-react";
import {
  FadeIn,
  ParallaxLayer,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";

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
  return (
    <section
      id="about"
      className="py-24 px-6 border-t border-border/50 relative overflow-hidden scroll-mt-24"
    >
      {/* Background Parallax Geometric Element */}
      <ParallaxLayer
        from="0%"
        to="-25%"
        className="absolute right-[-10%] top-[20%] text-border opacity-5 pointer-events-none -z-10"
      >
        <svg
          width="800"
          height="800"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.2"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </svg>
      </ParallaxLayer>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <FadeIn className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-muted shrink-0">
              01 // Logic &amp; Foundation
            </span>
            <div
              aria-hidden="true"
              className="h-px flex-grow max-w-xs bg-gradient-to-r from-muted/60 via-border to-transparent telemetry-rule"
            />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            The Architecture of Logic<span className="text-muted">.</span>
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left Column: The Narrative */}
          <StaggerGroup className="flex flex-col gap-6 text-muted text-base md:text-lg leading-relaxed">
            <StaggerItem>
              <p>
                My journey into software engineering isn&apos;t a standard
                bootcamp story. Grounded in the rigorous logic of a BSc in
                Mathematics, I approach web development as an exercise in
                complex problem-solving and systematic architecture.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                Beyond writing code, I founded and actively manage an
                educational institution, leading a team to teach young minds
                academics, robotics, and coding. This dual experience bridges
                the gap between technical execution and business reality. I
                don&apos;t just build features; I understand organizational
                needs, manage teams, and deliver products that actually scale.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                Whether I am designing a complex relational database schema with
                Prisma, managing institutional operations, or maintaining the
                strict discipline of my daily fitness training, my methodology
                remains the same: analyze, strategize, and execute with
                consistency.
              </p>
            </StaggerItem>
          </StaggerGroup>

          {/* Right Column: Skills Grid (Targeted by /#skills) */}
          <div id="skills" className="scroll-mt-28">
            <StaggerGroup className="flex flex-col gap-6">
              {skillCategories.map((category, index) => (
                <StaggerItem key={category.title}>
                  <SpotlightSurface
                    beam={index === 0}
                    className="p-6 rounded-xl border border-border bg-[#0a0a0a]/90 backdrop-blur-sm transition-colors duration-300 shadow-xl"
                  >
                    <div className="flex items-center gap-3 mb-4 relative z-20">
                      {category.icon}
                      <h3 className="text-lg font-medium text-foreground">
                        {category.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2 relative z-20">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 text-sm font-medium bg-background border border-border rounded-full text-muted hover:text-foreground hover:border-muted transition-colors duration-300 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </SpotlightSurface>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
