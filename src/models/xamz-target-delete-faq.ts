import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteFaq = {
  AwsKendraFrontendServiceDeleteFaq: "AWSKendraFrontendService.DeleteFaq",
} as const;
export type XAmzTargetDeleteFaq =
  | (typeof XAmzTargetDeleteFaq)[keyof typeof XAmzTargetDeleteFaq]
  | (string & {});

export const xAmzTargetDeleteFaqSchema: EnumSchema<XAmzTargetDeleteFaq> =
  s.enumOf<XAmzTargetDeleteFaq>(XAmzTargetDeleteFaq);
