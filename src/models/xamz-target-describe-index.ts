import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeIndex = {
  AwsKendraFrontendServiceDescribeIndex: "AWSKendraFrontendService.DescribeIndex",
} as const;
export type XAmzTargetDescribeIndex =
  | (typeof XAmzTargetDescribeIndex)[keyof typeof XAmzTargetDescribeIndex]
  | (string & {});

export const xAmzTargetDescribeIndexSchema: EnumSchema<XAmzTargetDescribeIndex> =
  s.enumOf<XAmzTargetDescribeIndex>(XAmzTargetDescribeIndex);
