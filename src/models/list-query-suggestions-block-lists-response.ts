import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  querySuggestionsBlockListSummarySchema,
  type QuerySuggestionsBlockListSummary,
} from "./query-suggestions-block-list-summary.js";

export type ListQuerySuggestionsBlockListsResponse = {
  /**
   * Summary items for a block list. This includes summary items on the block list ID, block list
   * name, when the block list was created, when the block list was last updated, and the count of
   * block words/phrases in the block list. For information on the current quota limits for block
   * lists, see Quotas for Amazon Kendra.
   */
  blockListSummaryItems?: QuerySuggestionsBlockListSummary[];
  /**
   * If the response is truncated, Amazon Kendra returns this token that you can use in the
   * subsequent request to retrieve the next set of block lists.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQuerySuggestionsBlockListsResponseSchema: Schema<ListQuerySuggestionsBlockListsResponse> =
  s.object<ListQuerySuggestionsBlockListsResponse>(
    {
      blockListSummaryItems: s.optional(s.array(s.lazy(() => querySuggestionsBlockListSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        blockListSummaryItems: "BlockListSummaryItems",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
