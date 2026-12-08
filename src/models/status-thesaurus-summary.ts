import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the thesaurus. */
export const StatusThesaurusSummary = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Updating: "UPDATING",
  ActiveButUpdateFailed: "ACTIVE_BUT_UPDATE_FAILED",
  Failed: "FAILED",
} as const;
export type StatusThesaurusSummary =
  | (typeof StatusThesaurusSummary)[keyof typeof StatusThesaurusSummary]
  | (string & {});

export const statusThesaurusSummarySchema: EnumSchema<StatusThesaurusSummary> =
  s.enumOf<StatusThesaurusSummary>(StatusThesaurusSummary);
