import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFeaturedResultsSets = {
  AwsKendraFrontendServiceListFeaturedResultsSets: "AWSKendraFrontendService.ListFeaturedResultsSets",
} as const;
export type XAmzTargetListFeaturedResultsSets =
  | (typeof XAmzTargetListFeaturedResultsSets)[keyof typeof XAmzTargetListFeaturedResultsSets]
  | (string & {});

export const xAmzTargetListFeaturedResultsSetsSchema: EnumSchema<XAmzTargetListFeaturedResultsSets> =
  s.enumOf<XAmzTargetListFeaturedResultsSets>(XAmzTargetListFeaturedResultsSets);
