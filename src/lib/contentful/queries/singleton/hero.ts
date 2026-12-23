import "server-only";
import type { Entry } from "contentful";
import { HeroSkeleton } from "@/lib/contentful/skeleton";
import { fetchSingleton } from "@/lib/contentful/queries/fetchSingleton";

export type HeroEntry = Entry<HeroSkeleton, "WITHOUT_UNRESOLVABLE_LINKS">;

export const fetchHero = () => fetchSingleton<HeroSkeleton>("hero", "hero", 2);
