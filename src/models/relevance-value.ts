import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the document was relevant or not relevant to the search. */
export const RelevanceValue = {
  Relevant: "RELEVANT",
  NotRelevant: "NOT_RELEVANT",
} as const;
export type RelevanceValue = (typeof RelevanceValue)[keyof typeof RelevanceValue] | (string & {});

export const relevanceValueSchema: EnumSchema<RelevanceValue> = s.enumOf<RelevanceValue>(RelevanceValue);
