import { ImageResponse } from "next/og";

export const alt = "Vape Shop Jaipur — Authentic Vapes & Same-Day Express Delivery";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          padding: "64px",
          borderTop: "16px solid #097883",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              backgroundColor: "#097883",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            VJ
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 800,
                color: "#0f172a",
                letterSpacing: "-0.02em",
              }}
            >
              VAPE SHOP JAIPUR
            </span>
            <span
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#097883",
              }}
            >
              100% AUTHENTIC • JAIPUR EXPRESS HUB
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <h1
            style={{
              fontSize: "58px",
              fontWeight: 800,
              color: "#0f172a",
              lineHeight: 1.12,
              margin: 0,
            }}
          >
            Authentic Vapes, Pod Kits &amp;{" "}
            <span style={{ color: "#097883" }}>30–60 Min Delivery</span>
          </h1>
          <p
            style={{
              fontSize: "26px",
              color: "#475569",
              margin: 0,
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            Scannable QR-verified devices and discreet same-day delivery across
            Malviya Nagar, C-Scheme, Vaishali Nagar, Mansarovar &amp; Raja Park.
          </p>
        </div>

        <div style={{ display: "flex", gap: "16px" }}>
          {[
            "100% Authentic QR Sealed",
            "30–60m Jaipur Delivery",
            "100% Discreet Packaging",
          ].map((pill) => (
            <div
              key={pill}
              style={{
                padding: "12px 22px",
                borderRadius: "999px",
                backgroundColor: "#e6f4f5",
                color: "#097883",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
