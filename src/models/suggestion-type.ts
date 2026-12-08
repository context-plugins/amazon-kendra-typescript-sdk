import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SuggestionType = {
  Query: "QUERY",
  DocumentAttributes: "DOCUMENT_ATTRIBUTES",
} as const;
export type SuggestionType = (typeof SuggestionType)[keyof typeof SuggestionType] | (string & {});

export const suggestionTypeSchema: EnumSchema<SuggestionType> = s.enumOf<SuggestionType>(SuggestionType);
