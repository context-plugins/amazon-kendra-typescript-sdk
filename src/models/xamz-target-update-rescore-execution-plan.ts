import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRescoreExecutionPlan = {
  AwsKendraRerankingFrontendServiceUpdateRescoreExecutionPlan:
    "AWSKendraRerankingFrontendService.UpdateRescoreExecutionPlan",
} as const;
export type XAmzTargetUpdateRescoreExecutionPlan =
  | (typeof XAmzTargetUpdateRescoreExecutionPlan)[keyof typeof XAmzTargetUpdateRescoreExecutionPlan]
  | (string & {});

export const xAmzTargetUpdateRescoreExecutionPlanSchema: EnumSchema<XAmzTargetUpdateRescoreExecutionPlan> =
  s.enumOf<XAmzTargetUpdateRescoreExecutionPlan>(XAmzTargetUpdateRescoreExecutionPlan);
