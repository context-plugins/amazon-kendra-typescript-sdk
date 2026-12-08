import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListFeaturedResultsSetsRequest = {
  /** The identifier of the index used for featuring results. */
  indexId: string;
  /**
   * If the response is truncated, Amazon Kendra returns a pagination token in the response. You can
   * use this pagination token to retrieve the next set of featured results sets.
   */
  nextToken?: string;
  /** The maximum number of featured results sets to return. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFeaturedResultsSetsRequestSchema: Schema<ListFeaturedResultsSetsRequest> =
  s.object<ListFeaturedResultsSetsRequest>(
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
