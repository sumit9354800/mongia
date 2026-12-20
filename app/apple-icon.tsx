import { ImageResponse } from "next/og";
import { LogoOg } from "@/components/ui/LogoOg";

// 180×180 PNG generated at build time (replace with a real apple-icon.png if you prefer).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1B1B1F" }}>
        <LogoOg size={150} />
      </div>
    ),
    size,
  );
}
