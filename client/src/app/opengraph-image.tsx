import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} | ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social share card (Facebook, LinkedIn, WhatsApp, X). Brand teal on near-black.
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
          padding: "72px",
          color: "white",
          backgroundColor: "#020304",
          backgroundImage:
            "radial-gradient(circle at 85% 0%, rgba(56, 217, 208, 0.45) 0%, rgba(2, 3, 4, 0) 55%), radial-gradient(circle at 0% 100%, rgba(15, 138, 110, 0.5) 0%, rgba(2, 3, 4, 0) 55%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 34, letterSpacing: 1 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 9,
              backgroundColor: "#38d9d0",
              marginRight: 16,
            }}
          />
          {SITE.name}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2 }}>
            Software, Web &amp; AI Company
          </div>
          <div style={{ fontSize: 78, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2, color: "#38d9d0" }}>
            from Sri Lanka, for the world
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "rgba(255,255,255,0.72)" }}>
            Web · Mobile Apps · AI Automation · ERP · SEO
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
