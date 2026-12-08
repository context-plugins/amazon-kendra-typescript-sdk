import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi = {
  AwsKendraFrontendServiceBatchDeleteFeaturedResultsSet:
    "AWSKendraFrontendService.BatchDeleteFeaturedResultsSet",
} as const;
export type XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi =
  | (typeof XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi)[keyof typeof XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi>(
    XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi,
  );
