import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServiceExperienceApi = {
  AwsKendraFrontendServiceCreateExperience: "AWSKendraFrontendService.CreateExperience",
} as const;
export type XAmzTargetAwsKendraFrontendServiceExperienceApi =
  | (typeof XAmzTargetAwsKendraFrontendServiceExperienceApi)[keyof typeof XAmzTargetAwsKendraFrontendServiceExperienceApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServiceExperienceApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServiceExperienceApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServiceExperienceApi>(XAmzTargetAwsKendraFrontendServiceExperienceApi);
