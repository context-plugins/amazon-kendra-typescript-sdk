import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutPrincipalMapping = {
  AwsKendraFrontendServicePutPrincipalMapping: "AWSKendraFrontendService.PutPrincipalMapping",
} as const;
export type XAmzTargetPutPrincipalMapping =
  | (typeof XAmzTargetPutPrincipalMapping)[keyof typeof XAmzTargetPutPrincipalMapping]
  | (string & {});

export const xAmzTargetPutPrincipalMappingSchema: EnumSchema<XAmzTargetPutPrincipalMapping> =
  s.enumOf<XAmzTargetPutPrincipalMapping>(XAmzTargetPutPrincipalMapping);
