import "server-only";
import type { Entry } from "contentful";
import { AboutEntrySkeleton, AboutSkeleton } from "@/lib/contentful/skeleton";
import { fetchSingleton } from "@/lib/contentful/queries/fetchSingleton";

export type AboutCmsEntry = Entry<AboutSkeleton, "WITHOUT_UNRESOLVABLE_LINKS">;
export type TimelineCmsEntry = Entry<AboutEntrySkeleton, "WITHOUT_UNRESOLVABLE_LINKS">;

export const fetchAbout = () => fetchSingleton<AboutSkeleton>("about", "about", 2);
