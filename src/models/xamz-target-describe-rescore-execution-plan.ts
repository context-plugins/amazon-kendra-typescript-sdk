import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRescoreExecutionPlan = {
  AwsKendraRerankingFrontendServiceDescribeRescoreExecutionPlan:
    "AWSKendraRerankingFrontendService.DescribeRescoreExecutionPlan",
} as const;
export type XAmzTargetDescribeRescoreExecutionPlan =
  | (typeof XAmzTargetDescribeRescoreExecutionPlan)[keyof typeof XAmzTargetDescribeRescoreExecutionPlan]
  | (string & {});

export const xAmzTargetDescribeRescoreExecutionPlanSchema: EnumSchema<XAmzTargetDescribeRescoreExecutionPlan> =
  s.enumOf<XAmzTargetDescribeRescoreExecutionPlan>(XAmzTargetDescribeRescoreExecutionPlan);
