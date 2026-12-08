import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartDataSourceSyncJob = {
  AwsKendraFrontendServiceStartDataSourceSyncJob: "AWSKendraFrontendService.StartDataSourceSyncJob",
} as const;
export type XAmzTargetStartDataSourceSyncJob =
  | (typeof XAmzTargetStartDataSourceSyncJob)[keyof typeof XAmzTargetStartDataSourceSyncJob]
  | (string & {});

export const xAmzTargetStartDataSourceSyncJobSchema: EnumSchema<XAmzTargetStartDataSourceSyncJob> =
  s.enumOf<XAmzTargetStartDataSourceSyncJob>(XAmzTargetStartDataSourceSyncJob);
