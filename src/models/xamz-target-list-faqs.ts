import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFaqs = {
  AwsKendraFrontendServiceListFaqs: "AWSKendraFrontendService.ListFaqs",
} as const;
export type XAmzTargetListFaqs = (typeof XAmzTargetListFaqs)[keyof typeof XAmzTargetListFaqs] | (string & {});

export const xAmzTargetListFaqsSchema: EnumSchema<XAmzTargetListFaqs> =
  s.enumOf<XAmzTargetListFaqs>(XAmzTargetListFaqs);
