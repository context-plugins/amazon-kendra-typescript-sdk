import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Only returns synchronization jobs with the Status field equal to the specified status. */
export const StatusFilter = {
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Syncing: "SYNCING",
  Incomplete: "INCOMPLETE",
  Stopping: "STOPPING",
  Aborted: "ABORTED",
  SyncingIndexing: "SYNCING_INDEXING",
} as const;
export type StatusFilter = (typeof StatusFilter)[keyof typeof StatusFilter] | (string & {});

export const statusFilterSchema: EnumSchema<StatusFilter> = s.enumOf<StatusFilter>(StatusFilter);
