import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAssociateEntitiesToExperience = {
  AwsKendraFrontendServiceAssociateEntitiesToExperience:
    "AWSKendraFrontendService.AssociateEntitiesToExperience",
} as const;
export type XAmzTargetAssociateEntitiesToExperience =
  | (typeof XAmzTargetAssociateEntitiesToExperience)[keyof typeof XAmzTargetAssociateEntitiesToExperience]
  | (string & {});

export const xAmzTargetAssociateEntitiesToExperienceSchema: EnumSchema<XAmzTargetAssociateEntitiesToExperience> =
  s.enumOf<XAmzTargetAssociateEntitiesToExperience>(XAmzTargetAssociateEntitiesToExperience);
