import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const alt = "Vape Shop Jaipur — Authentic Vapes & Same-Day Express Delivery";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const iconBuffer = readFileSync(join(process.cwd(), "public", "brand-icon.jpg"));
  const iconDataUri = `data:image/jpeg;base64,${iconBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "48px",
          backgroundColor: "#ffffff",
          padding: "56px 64px",
          borderTop: "14px solid #097883",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            height: "100%",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 800,
                color: "#097883",
                letterSpacing: "0.08em",
              }}
            >
              VAPE SHOP JAIPUR • 100% AUTHENTIC
            </span>
            <h1
              style={{
                fontSize: "52px",
                fontWeight: 800,
                color: "#0f172a",
                lineHeight: 1.12,
                margin: 0,
              }}
            >
              Authentic Vapes &amp;{" "}
              <span style={{ color: "#097883" }}>Same-Day Delivery</span>
            </h1>
          </div>

          <p
            style={{
              fontSize: "24px",
              color: "#475569",
              margin: 0,
              lineHeight: 1.4,
            }}
          >
            QR-verified disposable vapes, pod kits &amp; e-liquids delivered in
            30–60 minutes across Jaipur.
          </p>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {[
              "100% QR Verified",
              "30–60m Jaipur Express",
              "Discreet Parcel",
            ].map((pill) => (
              <div
                key={pill}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  backgroundColor: "#e6f4f5",
                  color: "#097883",
                  fontSize: "18px",
                  fontWeight: 700,
                }}
              >
                {pill}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "360px",
            height: "360px",
            borderRadius: "36px",
            overflow: "hidden",
            border: "4px solid #097883",
            backgroundColor: "#000000",
            flexShrink: 0,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={iconDataUri}
            alt="Vape Shop Jaipur Logo"
            width={360}
            height={360}
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    size
  );
}
