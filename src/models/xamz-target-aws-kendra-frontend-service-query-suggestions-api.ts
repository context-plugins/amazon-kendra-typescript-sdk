import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi = {
  AwsKendraFrontendServiceGetQuerySuggestions: "AWSKendraFrontendService.GetQuerySuggestions",
} as const;
export type XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi =
  | (typeof XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi)[keyof typeof XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServiceQuerySuggestionsApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi>(
    XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi,
  );
