import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateExperience = {
  AwsKendraFrontendServiceUpdateExperience: "AWSKendraFrontendService.UpdateExperience",
} as const;
export type XAmzTargetUpdateExperience =
  | (typeof XAmzTargetUpdateExperience)[keyof typeof XAmzTargetUpdateExperience]
  | (string & {});

export const xAmzTargetUpdateExperienceSchema: EnumSchema<XAmzTargetUpdateExperience> =
  s.enumOf<XAmzTargetUpdateExperience>(XAmzTargetUpdateExperience);
