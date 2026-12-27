import "server-only";
import type { Entry } from "contentful";
import { ProjectSkeleton } from "@/lib/contentful/skeleton";
import { fetchCollection } from "@/lib/contentful/queries/fetchCollections";

export type ProjectsEntry = Entry<ProjectSkeleton, "WITHOUT_UNRESOLVABLE_LINKS">;

export const fetchProjects = () =>
  fetchCollection<ProjectSkeleton>("project", {
    order: "fields.order",
    include: 1,
  });
