import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the rescore execution plan. When the value is ACTIVE, the rescore execution
 * plan is ready for use.
 */
export const StatusRescoreExecutionPlanSummary = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StatusRescoreExecutionPlanSummary =
  | (typeof StatusRescoreExecutionPlanSummary)[keyof typeof StatusRescoreExecutionPlanSummary]
  | (string & {});

export const statusRescoreExecutionPlanSummarySchema: EnumSchema<StatusRescoreExecutionPlanSummary> =
  s.enumOf<StatusRescoreExecutionPlanSummary>(StatusRescoreExecutionPlanSummary);
