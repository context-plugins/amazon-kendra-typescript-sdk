import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRescoreExecutionPlans = {
  AwsKendraRerankingFrontendServiceListRescoreExecutionPlans:
    "AWSKendraRerankingFrontendService.ListRescoreExecutionPlans",
} as const;
export type XAmzTargetListRescoreExecutionPlans =
  | (typeof XAmzTargetListRescoreExecutionPlans)[keyof typeof XAmzTargetListRescoreExecutionPlans]
  | (string & {});

export const xAmzTargetListRescoreExecutionPlansSchema: EnumSchema<XAmzTargetListRescoreExecutionPlans> =
  s.enumOf<XAmzTargetListRescoreExecutionPlans>(XAmzTargetListRescoreExecutionPlans);
