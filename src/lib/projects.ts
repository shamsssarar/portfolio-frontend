export const projectsData = [
  {
    id: "foodhub",
    title: "FoodHub Architecture",
    tagline:
      "A comprehensive food delivery backend featuring secure user authentication, complex relational order management, and real-time database updates.",
    techStack: ["Next.js", "Express", "Prisma", "PostgreSQL", "Neon DB"],
    githubLink: "https://github.com/shamsssarar/foodhub-frontend",
    liveLink: "https://foodhub-client-mu.vercel.app/",
    overview:
      "FoodHub is a complete full-stack food delivery application. The backend architecture was designed to handle complex relational data between users, restaurants, menu items, and real-time order tracking.",
    challenges:
      "The primary challenge was designing a robust Prisma schema that could efficiently query nested relationships without causing N+1 query performance bottlenecks, especially when calculating cart totals and applying relational discounts.",
    futurePlans:
      "I plan to implement Redis caching to speed up the restaurant menu fetching and integrate a WebSocket layer for live delivery driver tracking.",
  },
  {
    id: "vehicle-rental",
    title: "Vehicle Rental System",
    tagline:
      "A scalable rental management platform handling inventory tracking, booking logic, and secure payment workflows deployed via Vercel and Neon.",
    techStack: ["TypeScript", "Node.js", "Prisma", "Express", "Vercel"],
    githubLink: "https://github.com/shamsssarar/Vehicle-Rental-System",
    liveLink: "https://vehicles-system.vercel.app/",
    overview:
      "This system manages the entire lifecycle of a vehicle rental business. It handles inventory availability, calculates dynamic pricing based on rental duration, and securely processes user bookings.",
    challenges:
      "Handling concurrent booking attempts for the same vehicle required implementing strict database transaction blocks to prevent double-booking. Additionally, managing the environment variables and connection pooling for the Neon database in the Vercel serverless environment required fine-tuning the Prisma client.",
    futurePlans:
      "Upcoming features include a cron job system to automatically update vehicle status based on return dates and an admin dashboard for revenue analytics.",
  },
  {
    id: "aims-nation",
    title: "AiMS Nation",
    tagline:
      "An internal management system designed for an educational institution to track student progress, academic schedules, and robotics coursework.",
    techStack: ["Next.js", "Tailwind CSS", "PostgreSQL", "Prisma"],
    githubLink: "https://github.com/shamsssarar/frontend-aims_nation",
    liveLink: "https://aims-nation-frontend.vercel.app/",
    overview:
      "Built to digitize the operations of AiMS Nation, this platform allows administrators and instructors to track academic progression, schedule robotics and drawing workshops, and manage enrollment data centrally.",
    challenges:
      "Balancing the UI requirements to be simple enough for non-technical staff while maintaining a complex relational database backend for student records and course mappings.",
    futurePlans:
      "Integrating an automated SMS/Email notification system to update parents on student progress and workshop schedules.",
  },
];

export function getProjectById(id: string) {
  return projectsData.find((project) => project.id === id);
}
