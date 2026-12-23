import "server-only";
import type { Entry, EntrySkeletonType } from "contentful";
import { contentfulClient } from "@/lib/contentful/client";

export const fetchSingleton = async <S extends EntrySkeletonType>(
  entryId: string,
  contentTypeId: S["contentTypeId"],
  include: 0 | 1 | 2 | 3 | 4,
): Promise<Entry<S, "WITHOUT_UNRESOLVABLE_LINKS">> => {
  let entry: Entry<S, "WITHOUT_UNRESOLVABLE_LINKS">;

  try {
    entry = await contentfulClient.getEntry<S>(entryId, {
      include,
    });
  } catch (error) {
    throw new Error(`Contentful: could not load entry (entry "${entryId}"). Check it exists and is published.`, {
      cause: error,
    });
  }

  if (entry.sys.contentType.sys.id !== contentTypeId) {
    throw new Error(
      `Contentful: entry "${entryId}" is a "${entry.sys.contentType.sys.id}", expected "${contentTypeId}".`,
    );
  }
  return entry;
};
