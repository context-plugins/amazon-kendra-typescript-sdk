import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  indexConfigurationSummarySchema,
  type IndexConfigurationSummary,
} from "./index-configuration-summary.js";

export type ListIndicesResponse = {
  /** An array of summary information on the configuration of one or more indexes. */
  indexConfigurationSummaryItems?: IndexConfigurationSummary[];
  /**
   * If the response is truncated, Amazon Kendra returns this token that you can use in the
   * subsequent request to retrieve the next set of indexes.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIndicesResponseSchema: Schema<ListIndicesResponse> = s.object<ListIndicesResponse>(
  {
    indexConfigurationSummaryItems: s.optional(s.array(s.lazy(() => indexConfigurationSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      indexConfigurationSummaryItems: "IndexConfigurationSummaryItems",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
