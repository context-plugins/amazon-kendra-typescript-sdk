import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDataSource = {
  AwsKendraFrontendServiceUpdateDataSource: "AWSKendraFrontendService.UpdateDataSource",
} as const;
export type XAmzTargetUpdateDataSource =
  | (typeof XAmzTargetUpdateDataSource)[keyof typeof XAmzTargetUpdateDataSource]
  | (string & {});

export const xAmzTargetUpdateDataSourceSchema: EnumSchema<XAmzTargetUpdateDataSource> =
  s.enumOf<XAmzTargetUpdateDataSource>(XAmzTargetUpdateDataSource);
