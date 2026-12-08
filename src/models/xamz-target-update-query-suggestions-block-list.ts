import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateQuerySuggestionsBlockList = {
  AwsKendraFrontendServiceUpdateQuerySuggestionsBlockList:
    "AWSKendraFrontendService.UpdateQuerySuggestionsBlockList",
} as const;
export type XAmzTargetUpdateQuerySuggestionsBlockList =
  | (typeof XAmzTargetUpdateQuerySuggestionsBlockList)[keyof typeof XAmzTargetUpdateQuerySuggestionsBlockList]
  | (string & {});

export const xAmzTargetUpdateQuerySuggestionsBlockListSchema: EnumSchema<XAmzTargetUpdateQuerySuggestionsBlockList> =
  s.enumOf<XAmzTargetUpdateQuerySuggestionsBlockList>(XAmzTargetUpdateQuerySuggestionsBlockList);
