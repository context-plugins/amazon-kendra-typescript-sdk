import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFaq = {
  AwsKendraFrontendServiceDescribeFaq: "AWSKendraFrontendService.DescribeFaq",
} as const;
export type XAmzTargetDescribeFaq =
  | (typeof XAmzTargetDescribeFaq)[keyof typeof XAmzTargetDescribeFaq]
  | (string & {});

export const xAmzTargetDescribeFaqSchema: EnumSchema<XAmzTargetDescribeFaq> =
  s.enumOf<XAmzTargetDescribeFaq>(XAmzTargetDescribeFaq);
