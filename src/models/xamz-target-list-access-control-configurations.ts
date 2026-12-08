import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAccessControlConfigurations = {
  AwsKendraFrontendServiceListAccessControlConfigurations:
    "AWSKendraFrontendService.ListAccessControlConfigurations",
} as const;
export type XAmzTargetListAccessControlConfigurations =
  | (typeof XAmzTargetListAccessControlConfigurations)[keyof typeof XAmzTargetListAccessControlConfigurations]
  | (string & {});

export const xAmzTargetListAccessControlConfigurationsSchema: EnumSchema<XAmzTargetListAccessControlConfigurations> =
  s.enumOf<XAmzTargetListAccessControlConfigurations>(XAmzTargetListAccessControlConfigurations);
