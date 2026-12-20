import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/content/site";
import { LogoOg } from "@/components/ui/LogoOg";

// Generated once at build time (static).
export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`;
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
          alignItems: "center",
          background: "#1B1B1F",
          position: "relative",
          padding: 72,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 16,
            backgroundImage: "linear-gradient(135deg, #E5352B, #F7941D, #FFE600)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -160,
            width: 620,
            height: 620,
            borderRadius: 9999,
            border: "40px solid rgba(247,148,29,.18)",
          }}
        />
        <LogoOg size={260} />
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 56, color: "#fff" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>{SITE_CONFIG.name}</div>
          <div style={{ fontSize: 40, marginTop: 20, color: "#FFE600" }}>{SITE_CONFIG.tagline}</div>
          <div style={{ fontSize: 28, marginTop: 28, color: "rgba(255,255,255,.8)" }}>
            {`Tally · Excel · Python · Web Design · ${SITE_CONFIG.seoCity}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
