import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAccessControlConfiguration = {
  AwsKendraFrontendServiceUpdateAccessControlConfiguration:
    "AWSKendraFrontendService.UpdateAccessControlConfiguration",
} as const;
export type XAmzTargetUpdateAccessControlConfiguration =
  | (typeof XAmzTargetUpdateAccessControlConfiguration)[keyof typeof XAmzTargetUpdateAccessControlConfiguration]
  | (string & {});

export const xAmzTargetUpdateAccessControlConfigurationSchema: EnumSchema<XAmzTargetUpdateAccessControlConfiguration> =
  s.enumOf<XAmzTargetUpdateAccessControlConfiguration>(XAmzTargetUpdateAccessControlConfiguration);
