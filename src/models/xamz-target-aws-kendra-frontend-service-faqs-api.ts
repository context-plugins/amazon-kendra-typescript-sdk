import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServiceFaqsApi = {
  AwsKendraFrontendServiceCreateFaq: "AWSKendraFrontendService.CreateFaq",
} as const;
export type XAmzTargetAwsKendraFrontendServiceFaqsApi =
  | (typeof XAmzTargetAwsKendraFrontendServiceFaqsApi)[keyof typeof XAmzTargetAwsKendraFrontendServiceFaqsApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServiceFaqsApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServiceFaqsApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServiceFaqsApi>(XAmzTargetAwsKendraFrontendServiceFaqsApi);
