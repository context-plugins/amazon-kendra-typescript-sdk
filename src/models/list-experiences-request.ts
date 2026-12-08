import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListExperiencesRequest = {
  /** The identifier of the index for your Amazon Kendra experience. */
  indexId: string;
  /**
   * If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra
   * returns a pagination token in the response. You can use this pagination token to retrieve the
   * next set of Amazon Kendra experiences.
   */
  nextToken?: string;
  /** The maximum number of returned Amazon Kendra experiences. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExperiencesRequestSchema: Schema<ListExperiencesRequest> = s.object<ListExperiencesRequest>(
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
