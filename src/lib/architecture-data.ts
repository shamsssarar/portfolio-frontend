export interface ArchitectureNodeSpec {
  id: string;
  position: { x: number; y: number };
  layer: string;
  title: string;
  tech: string;
  status: string;
  summary: string;
  artifacts: string[];
  invariant: string;
}

export interface ArchitectureEdgeSpec {
  id: string;
  source: string;
  target: string;
  label: string;
}

export interface ChallengeComparisonSide {
  badge: string;
  headline: string;
  metricValue: string;
  metricSublabel: string;
  barPercent: number;
  summary: string;
  filename: string;
  code: string;
}

export interface ProjectArchitectureSpec {
  projectId: string;
  diagramTitle: string;
  diagramSubtitle: string;
  nodes: ArchitectureNodeSpec[];
  edges: ArchitectureEdgeSpec[];
  challenge: {
    title: string;
    context: string;
    naive: ChallengeComparisonSide;
    engineered: ChallengeComparisonSide;
  };
}

export const projectArchitectures: Record<string, ProjectArchitectureSpec> = {
  foodhub: {
    projectId: "foodhub",
    diagramTitle: "FoodHub Relational Order & Cart Topology",
    diagramSubtitle:
      "Click any system node to inspect its Prisma models, REST endpoints, and N+1 mitigation invariants.",
    nodes: [
      {
        id: "fh-client",
        position: { x: 20, y: 110 },
        layer: "01 // Presentation",
        title: "Next.js App Router UI",
        tech: "Next.js • Tailwind • Dynamic Cart",
        status: "SSR + Optimistic Cart",
        summary:
          "Renders server-fetched restaurant catalogs with client-side optimistic cart mutations and real-time order state.",
        artifacts: [
          "GET /restaurants/:slug (SSR Catalog)",
          "Optimistic Cart Context Reducer",
          "Protected Checkout Route Guard",
        ],
        invariant: "Zero redundant menu refetches during item quantity updates.",
      },
      {
        id: "fh-auth",
        position: { x: 280, y: 30 },
        layer: "02 // Security Gate",
        title: "JWT & RBAC Guard",
        tech: "Express Middleware • HTTP-Only JWT",
        status: "Stateless Verification",
        summary:
          "Validates signed tokens and enforces strict customer, restaurant-owner, and admin permission scopes before controller execution.",
        artifacts: [
          "verifyToken() & requireRole('CUSTOMER' | 'VENDOR')",
          "Token expiry & session rotation",
          "Payload schema sanitization",
        ],
        invariant: "Cross-tenant order mutations rejected pre-query at middleware boundary.",
      },
      {
        id: "fh-controller",
        position: { x: 280, y: 195 },
        layer: "03 // Domain Engine",
        title: "Order & Discount Engine",
        tech: "Express.js • TypeScript Services",
        status: "Single-Pass Pricing",
        summary:
          "Computes line-item subtotals, relational restaurant promo rules, and delivery fees in a deterministic server pass.",
        artifacts: [
          "POST /api/orders/checkout",
          "PATCH /api/orders/:id/status",
          "Server-authoritative price reconciliation",
        ],
        invariant: "Client-submitted prices are never trusted; totals derive strictly from DB snapshot.",
      },
      {
        id: "fh-prisma",
        position: { x: 550, y: 110 },
        layer: "04 // Data Access",
        title: "Prisma Batch Query Planner",
        tech: "Prisma ORM • Nested Select/Include",
        status: "N+1 Eliminated",
        summary:
          "Consolidates deeply nested user → cart → menuItem → discount tier lookups into batched relational joins.",
        artifacts: [
          "model Order { items OrderItem[] ... }",
          "model MenuItem { restaurantId, discountTier }",
          "prisma.order.create({ include: { items: true } })",
        ],
        invariant: "Constant O(1) SQL query count regardless of cart item count.",
      },
      {
        id: "fh-neon",
        position: { x: 820, y: 110 },
        layer: "05 // Persistence",
        title: "Neon PostgreSQL",
        tech: "Serverless Postgres • Pooled TLS",
        status: "Indexed FK Relations",
        summary:
          "Stores normalized relational schemas with composite B-Tree indexes on foreign keys and order status timestamps.",
        artifacts: [
          "@@index([userId, status, createdAt])",
          "@@index([restaurantId, isAvailable])",
          "PgBouncer Pooled Connection String",
        ],
        invariant: "Referential integrity enforced via cascading foreign-key constraints.",
      },
    ],
    edges: [
      { id: "e-fh-1", source: "fh-client", target: "fh-auth", label: "Bearer / Cookie" },
      { id: "e-fh-2", source: "fh-auth", target: "fh-controller", label: "Verified Claims" },
      { id: "e-fh-3", source: "fh-controller", target: "fh-prisma", label: "Typed DTO" },
      { id: "e-fh-4", source: "fh-prisma", target: "fh-neon", label: "2 Batched SQL Queries" },
    ],
    challenge: {
      title: "Eliminating Relational N+1 Bottlenecks in Cart & Discount Pricing",
      context:
        "Calculating checkout totals with per-item restaurant promotions initially triggered sequential database round-trips over serverless connections.",
      naive: {
        badge: "Naive Bottleneck",
        headline: "Per-Item Loop Queries (1 + 2N Round-Trips)",
        metricValue: "~380 ms",
        metricSublabel: "15 sequential SQL queries for a 7-item cart",
        barPercent: 92,
        summary:
          "Fetching each cart item's current price and active promotional rule inside an async loop multiplied network latency against remote serverless Postgres.",
        filename: "checkout.naive.ts",
        code: `// ❌ Anti-pattern: N+1 sequential round-trips inside loop
let total = 0;
for (const item of cartDto.items) {
  const menuItem = await prisma.menuItem.findUnique({
    where: { id: item.menuItemId },
  });
  const promo = await prisma.discount.findFirst({
    where: { restaurantId: menuItem?.restaurantId, active: true },
  });
  total += applyPromo(menuItem!.price * item.qty, promo);
}`,
      },
      engineered: {
        badge: "Production Architecture",
        headline: "Batched Relational Projection + In-Memory Map",
        metricValue: "~34 ms",
        metricSublabel: "2 constant SQL queries (91% latency reduction)",
        barPercent: 12,
        summary:
          "A single batched `in` query projects only required pricing columns and active restaurant discounts, reconciling totals in O(N) memory before an atomic order write.",
        filename: "checkout.service.ts",
        code: `// ✅ Production: Single relational batch query + atomic order write
const itemIds = cartDto.items.map((i) => i.menuItemId);
const catalog = await prisma.menuItem.findMany({
  where: { id: { in: itemIds }, isAvailable: true },
  select: {
    id: true,
    price: true,
    restaurant: {
      select: { discounts: { where: { active: true } } },
    },
  },
});

const priceMap = new Map(catalog.map((m) => [m.id, m]));
const verifiedOrder = computeAuthoritativeTotals(cartDto.items, priceMap);`,
      },
    },
  },

  "vehicle-rental": {
    projectId: "vehicle-rental",
    diagramTitle: "Vehicle Rental ACID Concurrency & Booking Pipeline",
    diagramSubtitle:
      "Click any node to inspect how concurrent booking collisions and serverless Neon connection limits are handled.",
    nodes: [
      {
        id: "vr-ingress",
        position: { x: 20, y: 110 },
        layer: "01 // API Ingress",
        title: "REST Booking Gateway",
        tech: "Express • TypeScript • JWT",
        status: "Schema Validated",
        summary:
          "Accepts reservation date-ranges, authenticates customer identity, and validates ISO window invariants.",
        artifacts: [
          "POST /api/v1/bookings/reserve",
          "GET /api/v1/vehicles/available",
          "Date-range sanity & RBAC checks",
        ],
        invariant: "Malformed or inverted date intervals rejected before DB pool acquisition.",
      },
      {
        id: "vr-pricing",
        position: { x: 285, y: 30 },
        layer: "02 // Valuation",
        title: "Dynamic Pricing Calculator",
        tech: "Pure TypeScript Domain Module",
        status: "Deterministic Tiers",
        summary:
          "Calculates duration-based rate tiers, multi-day discounts, and security deposit holds from vehicle category metadata.",
        artifacts: [
          "calculateRentalQuote(baseRate, startDate, endDate)",
          "Weekend & long-duration tier multipliers",
          "Idempotent payment intent metadata",
        ],
        invariant: "Pure mathematical function with zero side effects and deterministic output.",
      },
      {
        id: "vr-tx",
        position: { x: 285, y: 195 },
        layer: "03 // Concurrency Lock",
        title: "Prisma ACID $transaction",
        tech: "Interactive Transaction Block",
        status: "Zero Double-Booking",
        summary:
          "Executes overlap detection, booking creation, and vehicle availability state transition inside a single atomic transaction.",
        artifacts: [
          "prisma.$transaction(async (tx) => { ... })",
          "Overlap predicate: startDate < reqEnd && endDate > reqStart",
          "Automatic rollback on conflict",
        ],
        invariant: "Two simultaneous requests for the same vehicle cannot both commit.",
      },
      {
        id: "vr-pool",
        position: { x: 565, y: 110 },
        layer: "04 // Serverless Runtime",
        title: "Vercel + Prisma Singleton Pool",
        tech: "Neon Pooler •PgBouncer",
        status: "Cold-Start Tuned",
        summary:
          "Manages Prisma client instantiation and connection pooling parameters across ephemeral Vercel serverless invocations.",
        artifacts: [
          "Pooled DATABASE_URL (?pgbouncer=true&connection_limit=5)",
          "Direct DIRECT_URL for schema migrations",
          "Global singleton client cache",
        ],
        invariant: "Prevents Postgres connection exhaustion during traffic spikes.",
      },
      {
        id: "vr-db",
        position: { x: 830, y: 110 },
        layer: "05 // Storage",
        title: "Neon PostgreSQL Ledger",
        tech: "PostgreSQL • Fleet & Payment Tables",
        status: "ACID Durable",
        summary:
          "Persists fleet inventory states, immutable booking ledgers, and payment settlement references.",
        artifacts: [
          "model Vehicle { id, status, dailyRate, bookings[] }",
          "model Booking { vehicleId, startDate, endDate, status }",
          "@@index([vehicleId, startDate, endDate])",
        ],
        invariant: "Strict state machine transitions: AVAILABLE → RESERVED → IN_USE → MAINTENANCE.",
      },
    ],
    edges: [
      { id: "e-vr-1", source: "vr-ingress", target: "vr-pricing", label: "Window + Tier" },
      { id: "e-vr-2", source: "vr-ingress", target: "vr-tx", label: "Atomic Reserve" },
      { id: "e-vr-3", source: "vr-pricing", target: "vr-tx", label: "Verified Quote" },
      { id: "e-vr-4", source: "vr-tx", target: "vr-pool", label: "Locked Tx" },
      { id: "e-vr-5", source: "vr-pool", target: "vr-db", label: "Pooled Commit" },
    ],
    challenge: {
      title: "Preventing Double-Booking Race Conditions Under Concurrent Requests",
      context:
        "When two users clicked 'Reserve' on the same vehicle within milliseconds, separate check-and-create queries allowed overlapping bookings to succeed.",
      naive: {
        badge: "Naive Race Condition",
        headline: "Uncoordinated Check-Then-Insert Queries",
        metricValue: "Collision Risk",
        metricSublabel: "Race window between SELECT and INSERT under concurrency",
        barPercent: 88,
        summary:
          "Two concurrent serverless requests both read `overlapping === 0` before either write commits, resulting in double-booked inventory.",
        filename: "booking.race.ts",
        code: `// ❌ Race Condition: Concurrent requests pass check simultaneously
const conflict = await prisma.booking.count({
  where: {
    vehicleId,
    status: "CONFIRMED",
    startDate: { lt: endDate },
    endDate: { gt: startDate },
  },
});

if (conflict > 0) throw new Error("Vehicle unavailable");
// ⚠️ Another request can insert right here before create() runs!
return prisma.booking.create({ data: { vehicleId, startDate, endDate } });`,
      },
      engineered: {
        badge: "Production Architecture",
        headline: "Serializable Interactive Prisma $transaction Guard",
        metricValue: "0 Collisions",
        metricSublabel: "Atomic conflict verification & state mutation",
        barPercent: 10,
        summary:
          "Wrapping row lock/overlap verification and booking creation inside a serializable interactive transaction guarantees strict mutual exclusion.",
        filename: "booking.transaction.ts",
        code: `// ✅ Production: Atomic serializable transaction prevents double-booking
return prisma.$transaction(
  async (tx) => {
    const conflict = await tx.booking.findFirst({
      where: {
        vehicleId,
        status: { in: ["PENDING", "CONFIRMED"] },
        startDate: { lt: endDate },
        endDate: { gt: startDate },
      },
      select: { id: true },
    });

    if (conflict) throw new ConflictError("Vehicle already reserved for window");

    return tx.booking.create({
      data: { vehicleId, userId, startDate, endDate, totalCost },
    });
  },
  { isolationLevel: "Serializable" },
);`,
      },
    },
  },

  "aims-nation": {
    projectId: "aims-nation",
    diagramTitle: "AiMS Nation Multi-Role Institutional ERP Architecture",
    diagramSubtitle:
      "Click any node to inspect how Admin, Instructor, and Student workflows share a normalized academic database safely.",
    nodes: [
      {
        id: "an-portal",
        position: { x: 20, y: 110 },
        layer: "01 // Institutional UI",
        title: "Next.js SSR Role Portal",
        tech: "Next.js App Router • Tailwind CSS",
        status: "Task-Focused UX",
        summary:
          "Delivers tailored, low-friction dashboards for non-technical administrators, robotics instructors, and enrolled students.",
        artifacts: [
          "Server-rendered schedule & attendance views",
          "Zero-clutter enrollment & progress forms",
          "Responsive tablet/desktop classroom layouts",
        ],
        invariant: "UI complexity stripped to 1-click workflows for non-technical staff.",
      },
      {
        id: "an-rbac",
        position: { x: 290, y: 30 },
        layer: "02 // Access Boundary",
        title: "RBAC Policy Enforcer",
        tech: "Role Guards • Scoped Sessions",
        status: "3 Isolated Roles",
        summary:
          "Separates Admin financial/enrollment controls, Instructor grading/workshop rosters, and Student academic views.",
        artifacts: [
          "Role enum: ADMIN | INSTRUCTOR | STUDENT",
          "Server-side route & action authorization",
          "Scoped query filters injected from session",
        ],
        invariant: "Instructors and students can never query unauthorized cohort records.",
      },
      {
        id: "an-scheduler",
        position: { x: 290, y: 195 },
        layer: "03 // Academic Engine",
        title: "Curriculum & Robotics Scheduler",
        tech: "TypeScript Domain Logic",
        status: "Conflict-Free Slots",
        summary:
          "Coordinates multi-track enrollments across core academics, robotics labs, and drawing workshops.",
        artifacts: [
          "Cohort & time-slot mapping",
          "Student milestone & rubric progression",
          "Instructor classroom assignment",
        ],
        invariant: "Prevents overlapping lab room or instructor cohort assignments.",
      },
      {
        id: "an-prisma",
        position: { x: 565, y: 110 },
        layer: "04 // ORM Projection",
        title: "Prisma Role-Scoped Mapper",
        tech: "Prisma ORM • Strict Select DTOs",
        status: "Least-Privilege Fields",
        summary:
          "Projects role-specific column subsets so sensitive administrative fields never leave the database layer on student/instructor requests.",
        artifacts: [
          "model Enrollment { studentId, courseId, progress }",
          "model Workshop { track, schedule, instructorId }",
          "Role-specific select projections",
        ],
        invariant: "Zero PII or administrative over-fetching in serialized RSC payloads.",
      },
      {
        id: "an-pg",
        position: { x: 830, y: 110 },
        layer: "05 // Institutional Store",
        title: "PostgreSQL Relational Core",
        tech: "PostgreSQL • Normalized 3NF",
        status: "High Availability",
        summary:
          "Centralizes student records, robotics coursework rubrics, attendance logs, and workshop schedules.",
        artifacts: [
          "Unique composite constraint @@unique([studentId, courseId])",
          "Indexed cohort & term lookups",
          "Audit timestamps on progression updates",
        ],
        invariant: "Single source of truth replacing fragmented spreadsheets across the institution.",
      },
    ],
    edges: [
      { id: "e-an-1", source: "an-portal", target: "an-rbac", label: "Session Context" },
      { id: "e-an-2", source: "an-rbac", target: "an-scheduler", label: "Authorized Scope" },
      { id: "e-an-3", source: "an-rbac", target: "an-prisma", label: "Role Projection" },
      { id: "e-an-4", source: "an-scheduler", target: "an-prisma", label: "Schedule Mutation" },
      { id: "e-an-5", source: "an-prisma", target: "an-pg", label: "Normalized SQL" },
    ],
    challenge: {
      title: "Enforcing Least-Privilege RBAC Data Projections Across Shared Models",
      context:
        "Admins, instructors, and students query the same underlying Student and Coursework tables, requiring strict server-side data isolation and minimal payload sizes.",
      naive: {
        badge: "Naive Over-Fetching",
        headline: "Full-Model Fetch + UI-Only Role Hiding",
        metricValue: "Data Exposure",
        metricSublabel: "Full row serialized to client (~68% excess payload)",
        barPercent: 85,
        summary:
          "Returning default `include: { student: true }` objects and hiding admin-only fields in JSX leaks sensitive guardian/billing fields into network payloads.",
        filename: "roster.naive.ts",
        code: `// ❌ Anti-pattern: Over-fetching full student records & filtering in UI
const enrollments = await prisma.enrollment.findMany({
  where: { workshopId },
  include: {
    student: true, // ⚠️ Serializes guardian phone, tuition & internal notes!
    course: true,
  },
});
return enrollments;`,
      },
      engineered: {
        badge: "Production Architecture",
        headline: "Session-Scoped Prisma Select Projection",
        metricValue: "-68% Payload",
        metricSublabel: "Zero cross-role PII leakage • Server-rendered RSC",
        barPercent: 16,
        summary:
          "Role-aware projection builders enforce row ownership (`instructorId`) and column-level `select` whitelists directly inside the SQL query.",
        filename: "roster.rbac.ts",
        code: `// ✅ Production: Row + Column RBAC enforced inside Prisma SQL projection
const enrollments = await prisma.enrollment.findMany({
  where: {
    workshopId,
    ...(session.role === "INSTRUCTOR" && {
      workshop: { instructorId: session.userId },
    }),
  },
  select: {
    id: true,
    progressScore: true,
    student: { select: { id: true, fullName: true, gradeLevel: true } },
  },
});`,
      },
    },
  },
};
