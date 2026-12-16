import { ImageResponse } from "next/og";

export const alt = "Immobilien-Startklar Kassel – Dein Weg zur ersten eigenen Immobilie beginnt mit einem guten Plan.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#102B46", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: "#1680BE", display: "flex" }} />
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 3 }}>IMMOBILIEN-STARTKLAR KASSEL</div>
        </div>
        <div style={{ marginTop: 48, fontSize: 64, fontWeight: 800, lineHeight: 1.1, maxWidth: 1000 }}>
          Dein Weg zur ersten eigenen Immobilie beginnt mit einem guten Plan.
        </div>
        <div style={{ marginTop: 32, fontSize: 28, color: "#E3F1FA" }}>Startklar-Check · Eigenkapitalrechner · Finanzierungswissen</div>
      </div>
    ),
    size,
  );
}
