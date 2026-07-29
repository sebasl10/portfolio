import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social preview card. Rendered at build time with the system font stack —
 * next/og cannot use next/font, and fetching a font file here would add a
 * network dependency to the build for very little visual gain.
 */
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
          padding: 80,
          backgroundColor: "#08090c",
          backgroundImage:
            "radial-gradient(circle at 82% 12%, rgba(56,225,255,0.20) 0%, transparent 48%)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 26, color: "#38e1ff", letterSpacing: 6 }}>PORTFOLIO</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 88, fontWeight: 700, color: "#eceef2", letterSpacing: -2 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 38, color: "#9ba1ae" }}>{profile.role}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 56, height: 4, backgroundColor: "#38e1ff" }} />
          <div style={{ fontSize: 24, color: "#9ba1ae" }}>{profile.email}</div>
        </div>
      </div>
    ),
    size,
  );
}
