import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = "FlowRight Plumbing & HVAC - Calgary & Southern Alberta";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          padding: "72px",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              width: "84px",
              height: "84px",
              borderRadius: "18px",
              background: "#17c6d3",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "26px"
            }}
          >
            <div style={{ width: "40px", height: "40px", borderRadius: "9999px", border: "11px solid #101b3f" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "46px", fontWeight: 800, color: "#ffffff", letterSpacing: "-1px" }}>FLOWRIGHT</span>
            <span style={{ fontSize: "22px", fontWeight: 700, color: "#9fb4d8", letterSpacing: "5px" }}>PLUMBING &amp; HVAC</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: "96px", height: "10px", background: "#e53935", borderRadius: "9999px", marginBottom: "30px" }} />
          <span style={{ fontSize: "82px", fontWeight: 800, color: "#ffffff", lineHeight: 1.05, maxWidth: "940px" }}>
            Service that keeps your home running right.
          </span>
          <span style={{ fontSize: "34px", color: "#9fb4d8", marginTop: "26px" }}>Calgary &amp; Southern Alberta</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "30px", fontWeight: 700, color: "#17c6d3" }}>{siteConfig.phoneDisplay}</span>
          <span style={{ fontSize: "22px", color: "#6b7ea3" }}>Fictional portfolio demo</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
