import "server-only";
import type { Entry } from "contentful";
import { ContactSkeleton } from "@/lib/contentful/skeleton";
import { fetchSingleton } from "@/lib/contentful/queries/fetchSingleton";

export type ContactEntry = Entry<ContactSkeleton, "WITHOUT_UNRESOLVABLE_LINKS">;

export const fetchContact = () => fetchSingleton<ContactSkeleton>("contact", "contact", 0);
