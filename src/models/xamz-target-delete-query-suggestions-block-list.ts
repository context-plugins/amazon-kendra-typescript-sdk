import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteQuerySuggestionsBlockList = {
  AwsKendraFrontendServiceDeleteQuerySuggestionsBlockList:
    "AWSKendraFrontendService.DeleteQuerySuggestionsBlockList",
} as const;
export type XAmzTargetDeleteQuerySuggestionsBlockList =
  | (typeof XAmzTargetDeleteQuerySuggestionsBlockList)[keyof typeof XAmzTargetDeleteQuerySuggestionsBlockList]
  | (string & {});

export const xAmzTargetDeleteQuerySuggestionsBlockListSchema: EnumSchema<XAmzTargetDeleteQuerySuggestionsBlockList> =
  s.enumOf<XAmzTargetDeleteQuerySuggestionsBlockList>(XAmzTargetDeleteQuerySuggestionsBlockList);
