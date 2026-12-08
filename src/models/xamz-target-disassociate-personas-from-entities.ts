import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociatePersonasFromEntities = {
  AwsKendraFrontendServiceDisassociatePersonasFromEntities:
    "AWSKendraFrontendService.DisassociatePersonasFromEntities",
} as const;
export type XAmzTargetDisassociatePersonasFromEntities =
  | (typeof XAmzTargetDisassociatePersonasFromEntities)[keyof typeof XAmzTargetDisassociatePersonasFromEntities]
  | (string & {});

export const xAmzTargetDisassociatePersonasFromEntitiesSchema: EnumSchema<XAmzTargetDisassociatePersonasFromEntities> =
  s.enumOf<XAmzTargetDisassociatePersonasFromEntities>(XAmzTargetDisassociatePersonasFromEntities);
