import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt =
  "RidleyLab - Pelatihan AI Social Media Marketing & Pembuatan Website SEO AI CMS";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "images", "brand", "ridleylab-logo-white.png")
  );
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "56px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle monochrome grid accent */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "24px",
            display: "flex",
          }}
        />

        {/* Top header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="RidleyLab"
              width={210}
              height={70}
              style={{ objectFit: "contain" }}
            />
          </div>

          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.2)",
              fontSize: "16px",
              color: "#d4d4d8",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            AI Marketing Lab
          </div>
        </div>

        {/* Main copy: 2 equal service pillars */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "1020px",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: "40px",
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.025em",
                color: "#ffffff",
              }}
            >
              Pelatihan AI Social Media Marketing
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "21px",
                color: "#a1a1aa",
                lineHeight: 1.4,
              }}
            >
              Online Course · Online Mentoring · Offline Mentoring
            </div>
          </div>

          <div
            style={{
              display: "flex",
              width: "100%",
              height: "1px",
              backgroundColor: "rgba(255,255,255,0.12)",
            }}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: "40px",
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.025em",
                color: "#ffffff",
              }}
            >
              Pembuatan &amp; Pengelolaan Website SEO AI-CMS
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "21px",
                color: "#a1a1aa",
                lineHeight: 1.4,
              }}
            >
              Domain Sendiri · Technical SEO · Maintenance Bulanan
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#a1a1aa",
            position: "relative",
          }}
        >
          <span>Sistem Konten, SOP Tim &amp; Infrastruktur Website SEO Organik</span>
          <span style={{ color: "#ffffff", fontWeight: 600 }}>ridleylab.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
