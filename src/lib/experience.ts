export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  category: "Engineering" | "Leadership" | "Foundation";
  summary: string;
  highlights: string[];
  metrics: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: "independent-fullstack",
    period: "2025 — Present",
    role: "Independent Full-Stack Software Engineer",
    organization: "Production Web Systems",
    location: "Remote",
    category: "Engineering",
    summary:
      "Architecting and deploying end-to-end full-stack web applications from relational database schema design to edge-optimized Next.js interfaces.",
    highlights: [
      "Engineered JWT authentication, session lifecycles, and role-based access control (RBAC) across decoupled Express and Next.js services.",
      "Eliminated relational N+1 query bottlenecks and concurrent booking race conditions using Prisma interactive ACID transactions on Neon PostgreSQL.",
      "Optimized REST API payload structures and Server Component boundaries for sub-second initial page loads on Vercel.",
    ],
    metrics: ["3+ Live Production Systems", "ACID Prisma Schemas", "Strict TypeScript"],
  },
  {
    id: "aims-nation-founder",
    period: "Active Leadership",
    role: "Founder & Platform Architect",
    organization: "AiMS Nation",
    location: "Bangladesh",
    category: "Leadership",
    summary:
      "Founded and actively direct an educational institution teaching academics, robotics, and programming while building its internal digital infrastructure.",
    highlights: [
      "Lead a multidisciplinary team of instructors, aligning curriculum operations with real-world software and robotics engineering.",
      "Designed and shipped the internal AiMS Nation management portal to centralize student progression, workshop scheduling, and enrollment records.",
      "Bridged non-technical staff UX requirements with a normalized PostgreSQL + Prisma relational backend.",
    ],
    metrics: ["Team & Ops Leadership", "Internal ERP Shipped", "RBAC Multi-Role Portal"],
  },
  {
    id: "bsc-mathematics",
    period: "Expected Dec 2026",
    role: "Bachelor of Science in Mathematics",
    organization: "Rajshahi University",
    location: "Rajshahi, BD",
    category: "Foundation",
    summary:
      "Formal training in mathematical proof, discrete structures, linear algebra, and statistical modeling applied directly to software system design.",
    highlights: [
      "Translate set-theoretic and relational logic directly into normalized SQL/Prisma data models and invariant state machines.",
      "Apply algorithmic complexity analysis and quantitative reasoning to backend query planning and API throughput.",
    ],
    metrics: ["BSc Mathematics", "Algorithmic Modeling", "Relational Logic"],
  },
];
