import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Flysoft — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Keep social previews self-contained: no remote images or font requests.
export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 40,
        background: "#070B13",
        color: "#F4F7FB",
        backgroundImage:
          "radial-gradient(ellipse at 90% 15%, rgba(101,150,255,0.16), transparent 65%)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          padding: "36px 48px 40px",
          border: "1px solid rgba(244,247,251,0.15)",
          borderRadius: 28,
          background: "rgba(17,24,39,0.55)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 9 }}>
            {["#FF817B", "#EAC06A", "#73BF97"].map((color) => (
              <div
                key={color}
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: color,
                }}
              />
            ))}
          </div>
          <div style={{ display: "flex", color: "#A3ADBE", fontSize: 20 }}>
            flysoft.top
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              color: "#6596FF",
              fontSize: 20,
              letterSpacing: 3,
              marginBottom: 22,
            }}
          >
            DEVELOPER &amp; EXPLORER
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 120,
              fontWeight: 700,
              letterSpacing: -7,
              lineHeight: 1,
            }}
          >
            Flysoft<span style={{ color: "#6596FF" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              marginTop: 24,
              color: "#A3ADBE",
            }}
          >
            Full-Stack Developer
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            color: "#A3ADBE",
            fontSize: 20,
          }}
        >
          TypeScript <span style={{ color: "#6596FF" }}>/</span> Next.js
          <span style={{ color: "#6596FF" }}>/</span> Open Source
        </div>
      </div>
    </div>,
    size,
  );
}
