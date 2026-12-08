import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListExperiences = {
  AwsKendraFrontendServiceListExperiences: "AWSKendraFrontendService.ListExperiences",
} as const;
export type XAmzTargetListExperiences =
  | (typeof XAmzTargetListExperiences)[keyof typeof XAmzTargetListExperiences]
  | (string & {});

export const xAmzTargetListExperiencesSchema: EnumSchema<XAmzTargetListExperiences> =
  s.enumOf<XAmzTargetListExperiences>(XAmzTargetListExperiences);
