import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateEntitiesFromExperience = {
  AwsKendraFrontendServiceDisassociateEntitiesFromExperience:
    "AWSKendraFrontendService.DisassociateEntitiesFromExperience",
} as const;
export type XAmzTargetDisassociateEntitiesFromExperience =
  | (typeof XAmzTargetDisassociateEntitiesFromExperience)[keyof typeof XAmzTargetDisassociateEntitiesFromExperience]
  | (string & {});

export const xAmzTargetDisassociateEntitiesFromExperienceSchema: EnumSchema<XAmzTargetDisassociateEntitiesFromExperience> =
  s.enumOf<XAmzTargetDisassociateEntitiesFromExperience>(XAmzTargetDisassociateEntitiesFromExperience);
