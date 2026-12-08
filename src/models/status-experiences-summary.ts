import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The processing status of your Amazon Kendra experience. */
export const StatusExperiencesSummary = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StatusExperiencesSummary =
  | (typeof StatusExperiencesSummary)[keyof typeof StatusExperiencesSummary]
  | (string & {});

export const statusExperiencesSummarySchema: EnumSchema<StatusExperiencesSummary> =
  s.enumOf<StatusExperiencesSummary>(StatusExperiencesSummary);
