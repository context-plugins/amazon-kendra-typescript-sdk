import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServiceOperationsApi = {
  AwsKendraFrontendServiceClearQuerySuggestions: "AWSKendraFrontendService.ClearQuerySuggestions",
} as const;
export type XAmzTargetAwsKendraFrontendServiceOperationsApi =
  | (typeof XAmzTargetAwsKendraFrontendServiceOperationsApi)[keyof typeof XAmzTargetAwsKendraFrontendServiceOperationsApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServiceOperationsApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServiceOperationsApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServiceOperationsApi>(XAmzTargetAwsKendraFrontendServiceOperationsApi);
