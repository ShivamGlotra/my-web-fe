import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/metadata";

// Only include the homepage in the sitemap for now. There are no other pages that need to be indexed by search engines yet.
const sitemap = (): MetadataRoute.Sitemap => [{ url: SITE_URL }];

export default sitemap;
