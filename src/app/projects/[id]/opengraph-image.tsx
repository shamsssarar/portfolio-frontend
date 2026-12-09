import { ImageResponse } from "next/og";
import { getProjectById, projectsData } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";

export const alt = "Project Architecture Case Study";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);

  const title = project?.title ?? siteConfig.headline;
  const tagline = project?.tagline ?? siteConfig.description;
  const stack = project?.techStack ?? ["Next.js", "TypeScript", "Prisma"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#050505",
          color: "#e5e5e5",
          border: "2px solid #1f1f1f",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              color: "#a3a3a3",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Case Study // {siteConfig.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {siteConfig.shortBrand}.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              lineHeight: 1.4,
              color: "#a3a3a3",
              maxWidth: "980px",
            }}
          >
            {tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            borderTop: "1px solid #1f1f1f",
            paddingTop: "28px",
          }}
        >
          {stack.map((tech) => (
            <div
              key={tech}
              style={{
                display: "flex",
                padding: "8px 16px",
                borderRadius: 8,
                backgroundColor: "#0a0a0a",
                border: "1px solid #262626",
                fontSize: 18,
                color: "#e5e5e5",
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
