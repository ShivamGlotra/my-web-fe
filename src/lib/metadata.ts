import { Metadata } from "next";
import { SiteSettings } from "@/types/content";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

type PageMetadata = {
  site: SiteSettings;
  title: string;
  description: string;
  path: string;
};

export const pageMetadata = ({ site, title, description, path }: PageMetadata): Metadata => {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      siteName: `${site.firstName} ${site.lastName}`,
      locale: "en_CA",
      url: path,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
};
