import { ImageResponse } from "next/og";

// Image d'aperçu affichée quand le lien du site est partagé (LinkedIn, WhatsApp…)
export const alt = "Soheyl Izadi — Développeur Full Stack";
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
          padding: "72px 80px",
          background:
            "radial-gradient(circle at 20% 0%, rgba(94,234,212,0.25), transparent 55%), #0b0d0f",
          color: "#ededed",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 26,
            color: "#8b949e",
            fontFamily: "monospace",
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#5eead4" }} />
          Disponible pour une alternance
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>
            Soheyl Izadi
          </div>
          <div style={{ fontSize: 48, color: "#5eead4", marginTop: 8 }}>
            Développeur Full Stack
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#8b949e",
            fontFamily: "monospace",
          }}
        >
          <span>Next.js · TypeScript · Python</span>
          <span>Montpellier</span>
        </div>
      </div>
    ),
    size
  );
}
