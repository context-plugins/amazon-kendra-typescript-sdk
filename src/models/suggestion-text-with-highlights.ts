import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { suggestionHighlightSchema, type SuggestionHighlight } from "./suggestion-highlight.js";

export type SuggestionTextWithHighlights = {
  /** The query suggestion text to display to the user. */
  text?: string;
  /** The beginning and end of the query suggestion text that should be highlighted. */
  highlights?: SuggestionHighlight[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suggestionTextWithHighlightsSchema: Schema<SuggestionTextWithHighlights> =
  s.object<SuggestionTextWithHighlights>(
    {
      text: s.optional(s.string()),
      highlights: s.optional(s.array(s.lazy(() => suggestionHighlightSchema))),
      _keysMap: {
        text: "Text",
        highlights: "Highlights",
      },
    },
    { additionalProperties: s.json() },
  );
