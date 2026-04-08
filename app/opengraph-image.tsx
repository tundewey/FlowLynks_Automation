import { ImageResponse } from "next/og";

export const alt = "FlowLynks — AI automation agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "linear-gradient(135deg, #eef2ff 0%, #fafafa 50%, #ffffff 100%)",
          padding: 64,
        }}
      >
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: -0.02,
            color: "#18181b",
          }}
        >
          FlowLynks
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 28,
            fontWeight: 500,
            color: "#52525b",
            maxWidth: 920,
            lineHeight: 1.35,
          }}
        >
          AI automation and workflow systems for teams that need dependable
          delivery.
        </div>
      </div>
    ),
    { ...size },
  );
}
