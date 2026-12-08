import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuggestionHighlight = {
  /** The zero-based location in the response string where the highlight starts. */
  beginOffset?: number;
  /** The zero-based location in the response string where the highlight ends. */
  endOffset?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suggestionHighlightSchema: Schema<SuggestionHighlight> = s.object<SuggestionHighlight>(
  {
    beginOffset: s.optional(s.int()),
    endOffset: s.optional(s.int()),
    _keysMap: {
      beginOffset: "BeginOffset",
      endOffset: "EndOffset",
    },
  },
  { additionalProperties: s.json() },
);
