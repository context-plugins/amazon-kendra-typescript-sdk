import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteIndex = {
  AwsKendraFrontendServiceDeleteIndex: "AWSKendraFrontendService.DeleteIndex",
} as const;
export type XAmzTargetDeleteIndex =
  | (typeof XAmzTargetDeleteIndex)[keyof typeof XAmzTargetDeleteIndex]
  | (string & {});

export const xAmzTargetDeleteIndexSchema: EnumSchema<XAmzTargetDeleteIndex> =
  s.enumOf<XAmzTargetDeleteIndex>(XAmzTargetDeleteIndex);
