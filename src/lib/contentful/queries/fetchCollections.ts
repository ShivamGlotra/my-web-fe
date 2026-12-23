import "server-only";
import type { EntriesQueries, Entry, EntrySkeletonType } from "contentful";
import { contentfulClient } from "@/lib/contentful/client";

type CollectionOptions = {
  order: "fields.order" | "-fields.start";
  include?: 0 | 1 | 2 | 3 | 4;
};

export const fetchCollection = async <S extends EntrySkeletonType>(
  contentTypeId: S["contentTypeId"],
  { order, include = 0 }: CollectionOptions,
): Promise<Entry<S, "WITHOUT_UNRESOLVABLE_LINKS">[]> => {
  const query = {
    content_type: contentTypeId,
    order: [order],
    include,
  } as EntriesQueries<S, "WITHOUT_UNRESOLVABLE_LINKS">;

  const response = await contentfulClient.getEntries<S>(query);
  return response.items;
};
