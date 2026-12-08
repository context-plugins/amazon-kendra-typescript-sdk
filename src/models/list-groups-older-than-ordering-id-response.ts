import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSummarySchema, type GroupSummary } from "./group-summary.js";

export type ListGroupsOlderThanOrderingIdResponse = {
  /**
   * Summary information for list of groups that are mapped to users before a given ordering or
   * timestamp identifier.
   */
  groupsSummaries?: GroupSummary[];
  /**
   * If the response is truncated, Amazon Kendra returns this token that you can use in the
   * subsequent request to retrieve the next set of groups that are mapped to users before a given
   * ordering or timestamp identifier.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupsOlderThanOrderingIdResponseSchema: Schema<ListGroupsOlderThanOrderingIdResponse> =
  s.object<ListGroupsOlderThanOrderingIdResponse>(
    {
      groupsSummaries: s.optional(s.array(s.lazy(() => groupSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        groupsSummaries: "GroupsSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
