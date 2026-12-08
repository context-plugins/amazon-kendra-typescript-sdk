import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDataSource = {
  AwsKendraFrontendServiceDeleteDataSource: "AWSKendraFrontendService.DeleteDataSource",
} as const;
export type XAmzTargetDeleteDataSource =
  | (typeof XAmzTargetDeleteDataSource)[keyof typeof XAmzTargetDeleteDataSource]
  | (string & {});

export const xAmzTargetDeleteDataSourceSchema: EnumSchema<XAmzTargetDeleteDataSource> =
  s.enumOf<XAmzTargetDeleteDataSource>(XAmzTargetDeleteDataSource);
