import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeQuerySuggestionsConfig = {
  AwsKendraFrontendServiceDescribeQuerySuggestionsConfig:
    "AWSKendraFrontendService.DescribeQuerySuggestionsConfig",
} as const;
export type XAmzTargetDescribeQuerySuggestionsConfig =
  | (typeof XAmzTargetDescribeQuerySuggestionsConfig)[keyof typeof XAmzTargetDescribeQuerySuggestionsConfig]
  | (string & {});

export const xAmzTargetDescribeQuerySuggestionsConfigSchema: EnumSchema<XAmzTargetDescribeQuerySuggestionsConfig> =
  s.enumOf<XAmzTargetDescribeQuerySuggestionsConfig>(XAmzTargetDescribeQuerySuggestionsConfig);
