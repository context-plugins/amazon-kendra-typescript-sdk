import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFeaturedResultsSet = {
  AwsKendraFrontendServiceDescribeFeaturedResultsSet: "AWSKendraFrontendService.DescribeFeaturedResultsSet",
} as const;
export type XAmzTargetDescribeFeaturedResultsSet =
  | (typeof XAmzTargetDescribeFeaturedResultsSet)[keyof typeof XAmzTargetDescribeFeaturedResultsSet]
  | (string & {});

export const xAmzTargetDescribeFeaturedResultsSetSchema: EnumSchema<XAmzTargetDescribeFeaturedResultsSet> =
  s.enumOf<XAmzTargetDescribeFeaturedResultsSet>(XAmzTargetDescribeFeaturedResultsSet);
