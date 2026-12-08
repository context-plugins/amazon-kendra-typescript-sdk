import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDataSource = {
  AwsKendraFrontendServiceDescribeDataSource: "AWSKendraFrontendService.DescribeDataSource",
} as const;
export type XAmzTargetDescribeDataSource =
  | (typeof XAmzTargetDescribeDataSource)[keyof typeof XAmzTargetDescribeDataSource]
  | (string & {});

export const xAmzTargetDescribeDataSourceSchema: EnumSchema<XAmzTargetDescribeDataSource> =
  s.enumOf<XAmzTargetDescribeDataSource>(XAmzTargetDescribeDataSource);
