import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the block list. */
export const StatusQuerySuggestionsBlockListSummary = {
  Active: "ACTIVE",
  Creating: "CREATING",
  Deleting: "DELETING",
  Updating: "UPDATING",
  ActiveButUpdateFailed: "ACTIVE_BUT_UPDATE_FAILED",
  Failed: "FAILED",
} as const;
export type StatusQuerySuggestionsBlockListSummary =
  | (typeof StatusQuerySuggestionsBlockListSummary)[keyof typeof StatusQuerySuggestionsBlockListSummary]
  | (string & {});

export const statusQuerySuggestionsBlockListSummarySchema: EnumSchema<StatusQuerySuggestionsBlockListSummary> =
  s.enumOf<StatusQuerySuggestionsBlockListSummary>(StatusQuerySuggestionsBlockListSummary);
