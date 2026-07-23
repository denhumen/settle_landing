import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Settle — dump the chaos, get a plan";

async function loadManrope(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Manrope:wght@800",
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((res) => res.text());
    const url = css.match(/src: url\((.+?)\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((res) => res.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OgImage() {
  const manrope = await loadManrope();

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
          background: "linear-gradient(180deg, #12142B 0%, #232864 100%)",
          fontFamily: manrope ? "Manrope" : "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 40,
            fontWeight: 800,
            color: "#F5F6FF",
            letterSpacing: "-0.02em",
          }}
        >
          Settle
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 800,
              color: "#F5F6FF",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Dump the chaos.
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              backgroundImage:
                "linear-gradient(135deg, #5B67F1 0%, #8B5CF6 45%, #FF8552 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Get a plan.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: manrope
        ? [{ name: "Manrope", data: manrope, weight: 800 as const }]
        : undefined,
    },
  );
}
