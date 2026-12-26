import { getHero } from "@/lib/contentful";
import { getSiteSettings } from "@/lib/contentful";
import { ImageResponse } from "next/og";

export const alt = "Shivam Glotra, full-stack software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const OpenGraphImage = async () => {
  const [site, hero] = await Promise.all([getSiteSettings(), getHero()]);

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
      <div style={{ display: "flex", fontSize: 32, color: "#a3bf8c" }}>
        {site.firstName} {site.lastName}
      </div>
      <div style={{ display: "flex", fontSize: 72, lineHeight: 1.15 }}>{hero.headline}</div>
      <div style={{ display: "flex", fontSize: 28, color: "#cfcfca" }}>{site.role}</div>
    </div>,
    size,
  );
};

export default OpenGraphImage;
