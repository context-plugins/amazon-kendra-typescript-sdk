import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the FAQ. When the status is ACTIVE the FAQ is ready for use. */
export const StatusFaqSummary = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StatusFaqSummary = (typeof StatusFaqSummary)[keyof typeof StatusFaqSummary] | (string & {});

export const statusFaqSummarySchema: EnumSchema<StatusFaqSummary> =
  s.enumOf<StatusFaqSummary>(StatusFaqSummary);
