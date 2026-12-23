import "server-only";
import type { Entry } from "contentful";
import { ExperienceSkeleton } from "@/lib/contentful/skeleton";
import { fetchCollection } from "@/lib/contentful/queries/fetchCollections";

export type ExperienceEntry = Entry<ExperienceSkeleton, "WITHOUT_UNRESOLVABLE_LINKS">;

export const fetchExperience = () =>
  fetchCollection<ExperienceSkeleton>("experience", {
    order: "-fields.start",
  });
