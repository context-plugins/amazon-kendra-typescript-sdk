import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRescoreExecutionPlanSummarySchema,
  type StatusRescoreExecutionPlanSummary,
} from "./status-rescore-execution-plan-summary.js";

export type RescoreExecutionPlanSummary = {
  /** The name of the rescore execution plan. */
  name?: string;
  /** The identifier of the rescore execution plan. */
  id?: string;
  /** The Unix timestamp when the rescore execution plan was created. */
  createdAt?: Date;
  /** The Unix timestamp when the rescore execution plan was last updated. */
  updatedAt?: Date;
  /**
   * The current status of the rescore execution plan. When the value is ACTIVE, the rescore
   * execution plan is ready for use.
   */
  status?: StatusRescoreExecutionPlanSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rescoreExecutionPlanSummarySchema: Schema<RescoreExecutionPlanSummary> =
  s.object<RescoreExecutionPlanSummary>(
    {
      name: s.optional(s.string()),
      id: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusRescoreExecutionPlanSummarySchema)),
      _keysMap: {
        name: "Name",
        id: "Id",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
