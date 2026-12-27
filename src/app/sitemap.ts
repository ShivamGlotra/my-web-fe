import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/metadata";
import { getProjects } from "@/lib/contentful";

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const projects = await getProjects();

  return [
    {
      url: SITE_URL,
    },
    ...projects.map((project) => ({ url: `${SITE_URL}/projects/${project.slug}` })),
  ];
};

export default sitemap;
