import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopDataSourceSyncJob = {
  AwsKendraFrontendServiceStopDataSourceSyncJob: "AWSKendraFrontendService.StopDataSourceSyncJob",
} as const;
export type XAmzTargetStopDataSourceSyncJob =
  | (typeof XAmzTargetStopDataSourceSyncJob)[keyof typeof XAmzTargetStopDataSourceSyncJob]
  | (string & {});

export const xAmzTargetStopDataSourceSyncJobSchema: EnumSchema<XAmzTargetStopDataSourceSyncJob> =
  s.enumOf<XAmzTargetStopDataSourceSyncJob>(XAmzTargetStopDataSourceSyncJob);
