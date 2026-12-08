import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The mode is set to either ACTIVE or INACTIVE. If the Mode for query history is set to ENABLED
 * when calling UpdateQuerySuggestionsConfig and AttributeSuggestionsMode to use fields/attributes
 * is set to ACTIVE, and you haven't set your SuggestionTypes preference to DOCUMENT_ATTRIBUTES,
 * then Amazon Kendra uses the query history.
 */
export const AttributeSuggestionsMode = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type AttributeSuggestionsMode =
  | (typeof AttributeSuggestionsMode)[keyof typeof AttributeSuggestionsMode]
  | (string & {});

export const attributeSuggestionsModeSchema: EnumSchema<AttributeSuggestionsMode> =
  s.enumOf<AttributeSuggestionsMode>(AttributeSuggestionsMode);
