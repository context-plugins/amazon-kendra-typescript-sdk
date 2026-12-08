import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the index. When the status is ACTIVE, the index is ready to search. */
export const StatusIndexConfigurationSummary = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Failed: "FAILED",
  Updating: "UPDATING",
  SystemUpdating: "SYSTEM_UPDATING",
} as const;
export type StatusIndexConfigurationSummary =
  | (typeof StatusIndexConfigurationSummary)[keyof typeof StatusIndexConfigurationSummary]
  | (string & {});

export const statusIndexConfigurationSummarySchema: EnumSchema<StatusIndexConfigurationSummary> =
  s.enumOf<StatusIndexConfigurationSummary>(StatusIndexConfigurationSummary);
