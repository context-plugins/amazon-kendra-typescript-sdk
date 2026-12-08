import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListFaqsRequest = {
  /** The index for the FAQs. */
  indexId: string;
  /**
   * If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra
   * returns a pagination token in the response. You can use this pagination token to retrieve the
   * next set of FAQs.
   */
  nextToken?: string;
  /**
   * The maximum number of FAQs to return in the response. If there are fewer results in the list,
   * this response contains only the actual results.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFaqsRequestSchema: Schema<ListFaqsRequest> = s.object<ListFaqsRequest>(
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
