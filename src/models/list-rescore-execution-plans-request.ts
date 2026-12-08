import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRescoreExecutionPlansRequest = {
  /**
   * If the response is truncated, Amazon Kendra Intelligent Ranking returns a pagination token in
   * the response. You can use this pagination token to retrieve the next set of rescore execution
   * plans.
   */
  nextToken?: string;
  /** The maximum number of rescore execution plans to return. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRescoreExecutionPlansRequestSchema: Schema<ListRescoreExecutionPlansRequest> =
  s.object<ListRescoreExecutionPlansRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
