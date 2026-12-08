import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListQuerySuggestionsBlockListsRequest = {
  /**
   * The identifier of the index for a list of all block lists that exist for that index. For
   * information on the current quota limits for block lists, see Quotas for Amazon Kendra.
   */
  indexId: string;
  /**
   * If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra
   * returns a pagination token in the response. You can use this pagination token to retrieve the
   * next set of block lists (BlockListSummaryItems).
   */
  nextToken?: string;
  /** The maximum number of block lists to return. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQuerySuggestionsBlockListsRequestSchema: Schema<ListQuerySuggestionsBlockListsRequest> =
  s.object<ListQuerySuggestionsBlockListsRequest>(
    {
      indexId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        indexId: "IndexId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
