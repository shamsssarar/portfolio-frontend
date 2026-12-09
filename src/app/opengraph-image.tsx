import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
              alignItems: "center",
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "-0.04em",
            }}
          >
            <span>{siteConfig.shortBrand}</span>
            <span style={{ color: "#a3a3a3" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: 9999,
              border: "1px solid #262626",
              backgroundColor: "#0a0a0a",
              color: "#a3a3a3",
              fontSize: 18,
            }}
          >
            The Architecture of Logic
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 74,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: "#ffffff",
            }}
          >
            {siteConfig.name}.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 36,
              fontWeight: 500,
              color: "#a3a3a3",
            }}
          >
            {siteConfig.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1f1f1f",
            paddingTop: "28px",
            fontSize: 20,
            color: "#a3a3a3",
          }}
        >
          <div style={{ display: "flex", gap: "16px" }}>
            <span>Next.js</span>
            <span>•</span>
            <span>TypeScript</span>
            <span>•</span>
            <span>Prisma</span>
            <span>•</span>
            <span>PostgreSQL</span>
          </div>
          <div style={{ display: "flex", color: "#e5e5e5" }}>
            shamssarar.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
