import { getHero, getSiteSettings } from "@/lib/contentful";
import { createOgImage, OG_SIZE } from "@/lib/og-image";

export const alt = "Shivam Glotra, full-stack developer";
export const size = OG_SIZE;
export const contentType = "image/png";

const OpenGraphImage = async () => {
  const [site, hero] = await Promise.all([getSiteSettings(), getHero()]);
  return createOgImage({ top: `${site.firstName} ${site.lastName}`, title: hero.headline, bottom: site.role });
};
export default OpenGraphImage;
