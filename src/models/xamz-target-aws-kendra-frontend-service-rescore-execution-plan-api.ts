import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi = {
  AwsKendraRerankingFrontendServiceCreateRescoreExecutionPlan:
    "AWSKendraRerankingFrontendService.CreateRescoreExecutionPlan",
} as const;
export type XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi =
  | (typeof XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi)[keyof typeof XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi>(
    XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi,
  );
