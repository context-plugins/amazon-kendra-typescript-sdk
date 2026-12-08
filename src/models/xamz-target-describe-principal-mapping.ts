import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePrincipalMapping = {
  AwsKendraFrontendServiceDescribePrincipalMapping: "AWSKendraFrontendService.DescribePrincipalMapping",
} as const;
export type XAmzTargetDescribePrincipalMapping =
  | (typeof XAmzTargetDescribePrincipalMapping)[keyof typeof XAmzTargetDescribePrincipalMapping]
  | (string & {});

export const xAmzTargetDescribePrincipalMappingSchema: EnumSchema<XAmzTargetDescribePrincipalMapping> =
  s.enumOf<XAmzTargetDescribePrincipalMapping>(XAmzTargetDescribePrincipalMapping);
