import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDataSourceSyncJobs = {
  AwsKendraFrontendServiceListDataSourceSyncJobs: "AWSKendraFrontendService.ListDataSourceSyncJobs",
} as const;
export type XAmzTargetListDataSourceSyncJobs =
  | (typeof XAmzTargetListDataSourceSyncJobs)[keyof typeof XAmzTargetListDataSourceSyncJobs]
  | (string & {});

export const xAmzTargetListDataSourceSyncJobsSchema: EnumSchema<XAmzTargetListDataSourceSyncJobs> =
  s.enumOf<XAmzTargetListDataSourceSyncJobs>(XAmzTargetListDataSourceSyncJobs);
