import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/data/blog";
import { siteConfig } from "@/data/site";

export const alt = "FlowRight blog article";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const title = post?.title ?? "FlowRight Resources";
  const category = post?.category?.toUpperCase() ?? "RESOURCES";
  const readMinutes = post?.readMinutes;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101b3f",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(23,198,211,0.22), transparent 45%), radial-gradient(circle at 10% 90%, rgba(37,99,235,0.22), transparent 40%)",
          padding: "64px",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                width: "64px",
                height: "64px",
                borderRadius: "14px",
                background: "#17c6d3",
                alignItems: "center",
                justifyContent: "center",
                marginRight: "20px"
              }}
            >
              <div style={{ width: "30px", height: "30px", borderRadius: "9999px", border: "9px solid #101b3f" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "34px", fontWeight: 800, color: "#ffffff", letterSpacing: "-1px" }}>FLOWRIGHT</span>
              <span style={{ fontSize: "16px", fontWeight: 700, color: "#9fb4d8", letterSpacing: "4px" }}>PLUMBING &amp; HVAC</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              background: "rgba(37,99,235,0.25)",
              border: "2px solid #2563eb",
              borderRadius: "9999px",
              padding: "10px 26px",
              fontSize: "24px",
              fontWeight: 800,
              color: "#9fc1ff",
              letterSpacing: "3px"
            }}
          >
            {category}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: "96px", height: "10px", background: "#e53935", borderRadius: "9999px", marginBottom: "28px" }} />
          <span
            style={{
              fontSize: title.length > 60 ? "58px" : "66px",
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.12,
              maxWidth: "1040px"
            }}
          >
            {title}
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "26px", color: "#9fb4d8" }}>
            {readMinutes ? `${readMinutes} min read · ` : ""}Seasonal tips for Southern Alberta homes
          </span>
          <span style={{ fontSize: "26px", fontWeight: 700, color: "#17c6d3" }}>{siteConfig.phoneDisplay}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
