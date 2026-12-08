import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rescoreExecutionPlanSummarySchema,
  type RescoreExecutionPlanSummary,
} from "./rescore-execution-plan-summary.js";

export type ListRescoreExecutionPlansResponse = {
  /** An array of summary information for one or more rescore execution plans. */
  summaryItems?: RescoreExecutionPlanSummary[];
  /**
   * If the response is truncated, Amazon Kendra Intelligent Ranking returns a pagination token in
   * the response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRescoreExecutionPlansResponseSchema: Schema<ListRescoreExecutionPlansResponse> =
  s.object<ListRescoreExecutionPlansResponse>(
    {
      summaryItems: s.optional(s.array(s.lazy(() => rescoreExecutionPlanSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        summaryItems: "SummaryItems",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
