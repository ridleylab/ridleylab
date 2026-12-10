import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt = "RidleyLab - AI & Digital Systems Lab untuk Bisnis & Brand";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "images", "brand", "ridleylab-logo-white.png")
  );
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  const services = [
    {
      title: "Pelatihan AI Social Media Marketing",
      subtitle: "Online Course · Online Mentoring · Offline Mentoring",
    },
    {
      title: "Pembuatan Website SEO, GEO & AI-CMS",
      subtitle: "Domain Sendiri · Google SEO & AI Search · Maintenance Bulanan",
    },
    {
      title: "Custom Web & Mobile App",
      subtitle: "Non-AI & Agentic AI · Terima Beres & Full Custom Bertahap",
    },
  ];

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
          padding: "46px 64px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle monochrome frame border */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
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
              width={195}
              height={65}
              style={{ objectFit: "contain" }}
            />
          </div>

          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.2)",
              fontSize: "15px",
              color: "#d4d4d8",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            AI &amp; Digital Systems Lab
          </div>
        </div>

        {/* Main copy: 3 services */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            maxWidth: "1040px",
            position: "relative",
          }}
        >
          {services.map((item, idx) => (
            <div
              key={item.title}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              {idx > 0 && (
                <div
                  style={{
                    display: "flex",
                    width: "100%",
                    height: "1px",
                    backgroundColor: "rgba(255,255,255,0.12)",
                  }}
                />
              )}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    fontSize: "32px",
                    fontWeight: 700,
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                    color: "#ffffff",
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    display: "flex",
                    fontSize: "19px",
                    color: "#a1a1aa",
                    lineHeight: 1.35,
                  }}
                >
                  {item.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "20px",
            fontSize: "19px",
            color: "#a1a1aa",
            position: "relative",
          }}
        >
          <span>AI &amp; Digital Systems Lab untuk Bisnis &amp; Brand</span>
          <span style={{ color: "#ffffff", fontWeight: 600 }}>ridleylab.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
