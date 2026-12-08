import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the rescore execution plan. When the value is ACTIVE, the rescore execution
 * plan is ready for use. If the Status field value is FAILED, the ErrorMessage field contains a
 * message that explains why.
 */
export const StatusAwsKendraFrontendServiceRescoreExecutionPlanApi = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StatusAwsKendraFrontendServiceRescoreExecutionPlanApi =
  | (typeof StatusAwsKendraFrontendServiceRescoreExecutionPlanApi)[keyof typeof StatusAwsKendraFrontendServiceRescoreExecutionPlanApi]
  | (string & {});

export const statusAwsKendraFrontendServiceRescoreExecutionPlanApiSchema: EnumSchema<StatusAwsKendraFrontendServiceRescoreExecutionPlanApi> =
  s.enumOf<StatusAwsKendraFrontendServiceRescoreExecutionPlanApi>(
    StatusAwsKendraFrontendServiceRescoreExecutionPlanApi,
  );
