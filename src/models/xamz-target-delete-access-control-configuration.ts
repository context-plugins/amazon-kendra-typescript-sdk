import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAccessControlConfiguration = {
  AwsKendraFrontendServiceDeleteAccessControlConfiguration:
    "AWSKendraFrontendService.DeleteAccessControlConfiguration",
} as const;
export type XAmzTargetDeleteAccessControlConfiguration =
  | (typeof XAmzTargetDeleteAccessControlConfiguration)[keyof typeof XAmzTargetDeleteAccessControlConfiguration]
  | (string & {});

export const xAmzTargetDeleteAccessControlConfigurationSchema: EnumSchema<XAmzTargetDeleteAccessControlConfiguration> =
  s.enumOf<XAmzTargetDeleteAccessControlConfiguration>(XAmzTargetDeleteAccessControlConfiguration);
