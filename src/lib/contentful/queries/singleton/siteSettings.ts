import "server-only";
import type { Entry } from "contentful";
import type { SiteSettingsSkeleton } from "@/lib/contentful/skeleton";
import { fetchSingleton } from "@/lib/contentful/queries/fetchSingleton";

export type SiteSettingsEntry = Entry<SiteSettingsSkeleton, "WITHOUT_UNRESOLVABLE_LINKS">;

export const fetchSiteSettings = () => fetchSingleton<SiteSettingsSkeleton>("site-settings", "siteSettings", 1);
