export const siteConfig = {
  name: "Shams Sarar",
  shortBrand: "SD",
  role: "Full-Stack Software Engineer",
  headline: "SD. | Full-Stack Software Engineer",
  description:
    "Portfolio of Shams Sarar, Full-Stack Software Engineer specializing in Next.js, TypeScript, Prisma, PostgreSQL, and scalable web architectures.",
  location: "Based in Bangladesh • Open to Remote",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://shamssarar.vercel.app",
  email: "shamsssarar@gmail.com",
  phoneRaw: "+8801648186211",
  phoneDisplay: "+880 1648-186211",
  whatsappUrl: "https://wa.me/8801648186211",
  resumePath: "/Resume_of_Shams_Sarar .pdf",
  resumeDownloadName: "Shams_Sarar_Resume.pdf",
  links: {
    github: "https://github.com/shamsssarar",
    linkedin: "https://www.linkedin.com/in/shamss-sarar-6652902a7/",
  },
} as const;
