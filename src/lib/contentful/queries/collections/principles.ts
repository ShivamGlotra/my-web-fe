import "server-only";
import type { Entry } from "contentful";
import { PrincipleSkeleton } from "@/lib/contentful/skeleton";
import { fetchCollection } from "@/lib/contentful/queries/fetchCollections";

export type PrinciplesEntry = Entry<PrincipleSkeleton, "WITHOUT_UNRESOLVABLE_LINKS">;

export const fetchPrinciples = () =>
  fetchCollection<PrincipleSkeleton>("principle", {
    order: "fields.order",
    include: 1,
  });
