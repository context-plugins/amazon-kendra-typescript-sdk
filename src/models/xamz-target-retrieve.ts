import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRetrieve = {
  AwsKendraFrontendServiceRetrieve: "AWSKendraFrontendService.Retrieve",
} as const;
export type XAmzTargetRetrieve = (typeof XAmzTargetRetrieve)[keyof typeof XAmzTargetRetrieve] | (string & {});

export const xAmzTargetRetrieveSchema: EnumSchema<XAmzTargetRetrieve> =
  s.enumOf<XAmzTargetRetrieve>(XAmzTargetRetrieve);
