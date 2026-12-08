import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The execution status of the synchronization job. When the Status field is set to SUCCEEDED, the
 * synchronization job is done. If the status code is set to FAILED, the ErrorCode and ErrorMessage
 * fields give you the reason for the failure.
 */
export const StatusDataSourceSyncJob = {
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Syncing: "SYNCING",
  Incomplete: "INCOMPLETE",
  Stopping: "STOPPING",
  Aborted: "ABORTED",
  SyncingIndexing: "SYNCING_INDEXING",
} as const;
export type StatusDataSourceSyncJob =
  | (typeof StatusDataSourceSyncJob)[keyof typeof StatusDataSourceSyncJob]
  | (string & {});

export const statusDataSourceSyncJobSchema: EnumSchema<StatusDataSourceSyncJob> =
  s.enumOf<StatusDataSourceSyncJob>(StatusDataSourceSyncJob);
