import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListExperienceEntities = {
  AwsKendraFrontendServiceListExperienceEntities: "AWSKendraFrontendService.ListExperienceEntities",
} as const;
export type XAmzTargetListExperienceEntities =
  | (typeof XAmzTargetListExperienceEntities)[keyof typeof XAmzTargetListExperienceEntities]
  | (string & {});

export const xAmzTargetListExperienceEntitiesSchema: EnumSchema<XAmzTargetListExperienceEntities> =
  s.enumOf<XAmzTargetListExperienceEntities>(XAmzTargetListExperienceEntities);
