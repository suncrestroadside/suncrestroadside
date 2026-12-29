import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = "Suncrest Roadside Services: 24/7 roadside assistance";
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
          justifyContent: "center",
          padding: 80,
          background: "#0f172a",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, color: "#fcd34d", fontWeight: 700 }}>
          OPEN 24/7 · LYNCHBURG · FOREST · ROANOKE
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, marginTop: 24, lineHeight: 1.05 }}>
          Stuck on the road? Call us.
        </div>
        <div
          style={{
            marginTop: 48,
            alignSelf: "flex-start",
            background: "#f59e0b",
            color: "#0f172a",
            border: "6px solid #b45309",
            borderRadius: 24,
            padding: "20px 40px",
            fontSize: 60,
            fontWeight: 800,
          }}
        >
          {SITE.phone}
        </div>
        <div style={{ fontSize: 34, marginTop: 40, color: "#cbd5e1" }}>{SITE.name}</div>
      </div>
    ),
    size,
  );
}
