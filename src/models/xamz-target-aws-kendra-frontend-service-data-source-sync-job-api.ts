import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi = {
  AwsKendraFrontendServiceListDataSourceSyncJobs: "AWSKendraFrontendService.ListDataSourceSyncJobs",
} as const;
export type XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi =
  | (typeof XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi)[keyof typeof XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi>(
    XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi,
  );
