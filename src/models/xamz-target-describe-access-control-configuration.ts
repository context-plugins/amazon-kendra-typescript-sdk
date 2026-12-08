import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAccessControlConfiguration = {
  AwsKendraFrontendServiceDescribeAccessControlConfiguration:
    "AWSKendraFrontendService.DescribeAccessControlConfiguration",
} as const;
export type XAmzTargetDescribeAccessControlConfiguration =
  | (typeof XAmzTargetDescribeAccessControlConfiguration)[keyof typeof XAmzTargetDescribeAccessControlConfiguration]
  | (string & {});

export const xAmzTargetDescribeAccessControlConfigurationSchema: EnumSchema<XAmzTargetDescribeAccessControlConfiguration> =
  s.enumOf<XAmzTargetDescribeAccessControlConfiguration>(XAmzTargetDescribeAccessControlConfiguration);
