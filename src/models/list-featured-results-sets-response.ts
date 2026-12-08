import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  featuredResultsSetSummarySchema,
  type FeaturedResultsSetSummary,
} from "./featured-results-set-summary.js";

export type ListFeaturedResultsSetsResponse = {
  /** An array of summary information for one or more featured results sets. */
  featuredResultsSetSummaryItems?: FeaturedResultsSetSummary[];
  /** If the response is truncated, Amazon Kendra returns a pagination token in the response. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFeaturedResultsSetsResponseSchema: Schema<ListFeaturedResultsSetsResponse> =
  s.object<ListFeaturedResultsSetsResponse>(
    {
      featuredResultsSetSummaryItems: s.optional(s.array(s.lazy(() => featuredResultsSetSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        featuredResultsSetSummaryItems: "FeaturedResultsSetSummaryItems",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
