import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAssociatePersonasToEntities = {
  AwsKendraFrontendServiceAssociatePersonasToEntities: "AWSKendraFrontendService.AssociatePersonasToEntities",
} as const;
export type XAmzTargetAssociatePersonasToEntities =
  | (typeof XAmzTargetAssociatePersonasToEntities)[keyof typeof XAmzTargetAssociatePersonasToEntities]
  | (string & {});

export const xAmzTargetAssociatePersonasToEntitiesSchema: EnumSchema<XAmzTargetAssociatePersonasToEntities> =
  s.enumOf<XAmzTargetAssociatePersonasToEntities>(XAmzTargetAssociatePersonasToEntities);
