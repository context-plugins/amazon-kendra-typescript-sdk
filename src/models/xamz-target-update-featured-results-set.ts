import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFeaturedResultsSet = {
  AwsKendraFrontendServiceUpdateFeaturedResultsSet: "AWSKendraFrontendService.UpdateFeaturedResultsSet",
} as const;
export type XAmzTargetUpdateFeaturedResultsSet =
  | (typeof XAmzTargetUpdateFeaturedResultsSet)[keyof typeof XAmzTargetUpdateFeaturedResultsSet]
  | (string & {});

export const xAmzTargetUpdateFeaturedResultsSetSchema: EnumSchema<XAmzTargetUpdateFeaturedResultsSet> =
  s.enumOf<XAmzTargetUpdateFeaturedResultsSet>(XAmzTargetUpdateFeaturedResultsSet);
