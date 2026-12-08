import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  suggestionTextWithHighlightsSchema,
  type SuggestionTextWithHighlights,
} from "./suggestion-text-with-highlights.js";

export type SuggestionValue = {
  text?: SuggestionTextWithHighlights;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suggestionValueSchema: Schema<SuggestionValue> = s.object<SuggestionValue>(
  {
    text: s.optional(s.lazy(() => suggestionTextWithHighlightsSchema)),
    _keysMap: {
      text: "Text",
    },
  },
  { additionalProperties: s.json() },
);
