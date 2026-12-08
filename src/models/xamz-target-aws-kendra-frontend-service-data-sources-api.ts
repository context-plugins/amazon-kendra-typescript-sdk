import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServiceDataSourcesApi = {
  AwsKendraFrontendServiceCreateDataSource: "AWSKendraFrontendService.CreateDataSource",
} as const;
export type XAmzTargetAwsKendraFrontendServiceDataSourcesApi =
  | (typeof XAmzTargetAwsKendraFrontendServiceDataSourcesApi)[keyof typeof XAmzTargetAwsKendraFrontendServiceDataSourcesApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServiceDataSourcesApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServiceDataSourcesApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServiceDataSourcesApi>(
    XAmzTargetAwsKendraFrontendServiceDataSourcesApi,
  );
