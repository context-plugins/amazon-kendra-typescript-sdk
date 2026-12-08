import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteExperience = {
  AwsKendraFrontendServiceDeleteExperience: "AWSKendraFrontendService.DeleteExperience",
} as const;
export type XAmzTargetDeleteExperience =
  | (typeof XAmzTargetDeleteExperience)[keyof typeof XAmzTargetDeleteExperience]
  | (string & {});

export const xAmzTargetDeleteExperienceSchema: EnumSchema<XAmzTargetDeleteExperience> =
  s.enumOf<XAmzTargetDeleteExperience>(XAmzTargetDeleteExperience);
