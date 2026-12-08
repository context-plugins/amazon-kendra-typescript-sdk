import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListIndices = {
  AwsKendraFrontendServiceListIndices: "AWSKendraFrontendService.ListIndices",
} as const;
export type XAmzTargetListIndices =
  | (typeof XAmzTargetListIndices)[keyof typeof XAmzTargetListIndices]
  | (string & {});

export const xAmzTargetListIndicesSchema: EnumSchema<XAmzTargetListIndices> =
  s.enumOf<XAmzTargetListIndices>(XAmzTargetListIndices);
