import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi = {
  AwsKendraFrontendServiceCreateQuerySuggestionsBlockList:
    "AWSKendraFrontendService.CreateQuerySuggestionsBlockList",
} as const;
export type XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi =
  | (typeof XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi)[keyof typeof XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi>(
    XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi,
  );
