import { notFound } from "next/navigation";
import { createOgImage, OG_SIZE } from "@/lib/og-image";
import { formatProjectMeta } from "@/lib/format";
import { getProjectBySlug, getSiteSettings } from "@/lib/contentful";

export const alt = "Project preview";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function ProjectImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [project, site] = await Promise.all([getProjectBySlug(slug), getSiteSettings()]);

  if (!project) notFound();

  return createOgImage({
    top: `${site.firstName} ${site.lastName}`,
    title: project.title,
    bottom: formatProjectMeta(project),
  });
}
