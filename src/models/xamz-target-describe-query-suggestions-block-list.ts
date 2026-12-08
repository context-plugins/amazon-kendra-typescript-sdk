import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeQuerySuggestionsBlockList = {
  AwsKendraFrontendServiceDescribeQuerySuggestionsBlockList:
    "AWSKendraFrontendService.DescribeQuerySuggestionsBlockList",
} as const;
export type XAmzTargetDescribeQuerySuggestionsBlockList =
  | (typeof XAmzTargetDescribeQuerySuggestionsBlockList)[keyof typeof XAmzTargetDescribeQuerySuggestionsBlockList]
  | (string & {});

export const xAmzTargetDescribeQuerySuggestionsBlockListSchema: EnumSchema<XAmzTargetDescribeQuerySuggestionsBlockList> =
  s.enumOf<XAmzTargetDescribeQuerySuggestionsBlockList>(XAmzTargetDescribeQuerySuggestionsBlockList);
