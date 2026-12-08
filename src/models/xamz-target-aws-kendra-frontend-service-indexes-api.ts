import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServiceIndexesApi = {
  AwsKendraFrontendServiceCreateIndex: "AWSKendraFrontendService.CreateIndex",
} as const;
export type XAmzTargetAwsKendraFrontendServiceIndexesApi =
  | (typeof XAmzTargetAwsKendraFrontendServiceIndexesApi)[keyof typeof XAmzTargetAwsKendraFrontendServiceIndexesApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServiceIndexesApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServiceIndexesApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServiceIndexesApi>(XAmzTargetAwsKendraFrontendServiceIndexesApi);
