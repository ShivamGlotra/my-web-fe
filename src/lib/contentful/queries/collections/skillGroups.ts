import "server-only";
import type { Entry } from "contentful";
import { SkillGroupSkeleton } from "@/lib/contentful/skeleton";
import { fetchCollection } from "@/lib/contentful/queries/fetchCollections";

export type SkillGroupsEntry = Entry<SkillGroupSkeleton, "WITHOUT_UNRESOLVABLE_LINKS">;

export const fetchSkillGroups = () =>
  fetchCollection<SkillGroupSkeleton>("skillGroup", {
    order: "fields.order",
  });
