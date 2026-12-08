import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRescoreExecutionPlan = {
  AwsKendraRerankingFrontendServiceDeleteRescoreExecutionPlan:
    "AWSKendraRerankingFrontendService.DeleteRescoreExecutionPlan",
} as const;
export type XAmzTargetDeleteRescoreExecutionPlan =
  | (typeof XAmzTargetDeleteRescoreExecutionPlan)[keyof typeof XAmzTargetDeleteRescoreExecutionPlan]
  | (string & {});

export const xAmzTargetDeleteRescoreExecutionPlanSchema: EnumSchema<XAmzTargetDeleteRescoreExecutionPlan> =
  s.enumOf<XAmzTargetDeleteRescoreExecutionPlan>(XAmzTargetDeleteRescoreExecutionPlan);
