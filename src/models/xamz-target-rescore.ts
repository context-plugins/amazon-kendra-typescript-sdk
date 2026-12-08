import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRescore = {
  AwsKendraRerankingFrontendServiceRescore: "AWSKendraRerankingFrontendService.Rescore",
} as const;
export type XAmzTargetRescore = (typeof XAmzTargetRescore)[keyof typeof XAmzTargetRescore] | (string & {});

export const xAmzTargetRescoreSchema: EnumSchema<XAmzTargetRescore> =
  s.enumOf<XAmzTargetRescore>(XAmzTargetRescore);
