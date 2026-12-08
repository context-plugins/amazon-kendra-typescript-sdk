import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServicePrincipalMappingApi = {
  AwsKendraFrontendServiceDeletePrincipalMapping: "AWSKendraFrontendService.DeletePrincipalMapping",
} as const;
export type XAmzTargetAwsKendraFrontendServicePrincipalMappingApi =
  | (typeof XAmzTargetAwsKendraFrontendServicePrincipalMappingApi)[keyof typeof XAmzTargetAwsKendraFrontendServicePrincipalMappingApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServicePrincipalMappingApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServicePrincipalMappingApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServicePrincipalMappingApi>(
    XAmzTargetAwsKendraFrontendServicePrincipalMappingApi,
  );
