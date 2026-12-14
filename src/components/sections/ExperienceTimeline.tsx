import { Cpu, GraduationCap, Users } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";
import { ExperienceSpine } from "@/components/motion/ExperienceSpine";
import { experienceData, type ExperienceItem } from "@/lib/experience";

const impactStats = [
  {
    value: "03+",
    label: "Production Systems",
    detail: "Decoupled Next.js, Express & Prisma deployments",
  },
  {
    value: "Founder",
    label: "AiMS Nation Leadership",
    detail: "Directing engineering, operations & instructor teams",
  },
  {
    value: "BSc",
    label: "Mathematics Foundation",
    detail: "Rajshahi University • Algorithmic & relational rigor",
  },
];

function CategoryIcon({ category }: { category: ExperienceItem["category"] }) {
  if (category === "Leadership") {
    return <Users size={18} className="text-foreground" />;
  }
  if (category === "Foundation") {
    return <GraduationCap size={18} className="text-foreground" />;
  }
  return <Cpu size={18} className="text-foreground" />;
}

export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="py-24 px-6 border-t border-border/50 relative z-10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto w-full">
        <FadeIn className="mb-14">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-muted shrink-0">
              02 // Trajectory &amp; Leadership
            </span>
            <div
              aria-hidden="true"
              className="h-px flex-grow max-w-xs bg-gradient-to-r from-muted/60 via-border to-transparent telemetry-rule"
            />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Engineering &amp; Institutional Spine
            <span className="text-muted">.</span>
          </h2>
          <p className="text-muted mt-4 max-w-2xl text-base md:text-lg">
            Bridging formal mathematical proof, hands-on executive leadership,
            and production full-stack software engineering.
          </p>
        </FadeIn>

        {/* Quantified Recruiter Proof-of-Impact Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {impactStats.map((stat) => (
            <SpotlightSurface
              key={stat.label}
              className="p-5 rounded-xl border border-border bg-[#0a0a0a]/85 backdrop-blur-sm"
            >
              <div className="relative z-20">
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <span className="text-2xl md:text-3xl font-bold font-mono tracking-tight text-foreground">
                    {stat.value}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-muted">
                    {stat.label}
                  </span>
                </div>
                <p className="text-xs text-muted/90 leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            </SpotlightSurface>
          ))}
        </div>

        {/* Scrubbed SVG Circuit Timeline */}
        <ExperienceSpine>
          <div className="flex flex-col gap-10">
            {experienceData.map((item, idx) => (
              <div
                key={item.id}
                data-experience-item
                className="relative group"
              >
                {/* Circuit Junction Node */}
                <span
                  data-experience-dot
                  aria-hidden="true"
                  className="absolute -left-[29px] md:-left-[43px] top-7 w-4 h-4 rounded-full border-2 border-border bg-[#050505] transition-all duration-300 data-[active=true]:border-accent data-[active=true]:bg-foreground data-[active=true]:shadow-[0_0_14px_rgba(255,255,255,0.6)]"
                />

                <div data-experience-card className="will-change-transform">
                  <SpotlightSurface
                    beam={idx === 0}
                    className="p-6 md:p-8 rounded-2xl border border-border bg-[#0a0a0a]/90 shadow-xl"
                  >
                    <div className="relative z-20">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-border bg-background text-xs font-mono text-muted">
                          <CategoryIcon category={item.category} />
                          <span>{`0${idx + 1} // ${item.category}`}</span>
                        </div>

                        <span className="text-xs font-mono tracking-wider uppercase text-muted">
                          {item.period} • {item.location}
                        </span>
                      </div>

                      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-1">
                        {item.role}
                      </h3>
                      <p className="text-sm font-mono text-muted mb-4">
                        {item.organization}
                      </p>

                      <p className="text-sm md:text-base text-muted leading-relaxed mb-5">
                        {item.summary}
                      </p>

                      <ul className="flex flex-col gap-2.5 mb-6">
                        {item.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm text-muted/90 leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-muted shrink-0"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {item.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="text-xs font-mono px-2.5 py-1 rounded border border-border bg-background text-foreground/90"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightSurface>
                </div>
              </div>
            ))}
          </div>
        </ExperienceSpine>
      </div>
    </section>
  );
}
