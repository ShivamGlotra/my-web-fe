import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

type OgImageProps = { top: string; title: string; bottom: string };

export const createOgImage = ({ top, title, bottom }: OgImageProps): ImageResponse => {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        backgroundColor: "#222222",
        color: "#ffffff",
      }}
    >
      <div style={{ display: "flex", fontSize: 32, color: "#a3bf8c" }}>{top}</div>
      <div style={{ display: "flex", fontSize: 72, lineHeight: 1.15 }}>{title}</div>
      <div style={{ display: "flex", fontSize: 28, color: "#cfcfca" }}>{bottom}</div>
    </div>,
    OG_SIZE,
  );
};
