import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateFeaturedResultsSet = {
  AwsKendraFrontendServiceCreateFeaturedResultsSet: "AWSKendraFrontendService.CreateFeaturedResultsSet",
} as const;
export type XAmzTargetCreateFeaturedResultsSet =
  | (typeof XAmzTargetCreateFeaturedResultsSet)[keyof typeof XAmzTargetCreateFeaturedResultsSet]
  | (string & {});

export const xAmzTargetCreateFeaturedResultsSetSchema: EnumSchema<XAmzTargetCreateFeaturedResultsSet> =
  s.enumOf<XAmzTargetCreateFeaturedResultsSet>(XAmzTargetCreateFeaturedResultsSet);
