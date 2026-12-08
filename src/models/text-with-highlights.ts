import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { highlightSchema, type Highlight } from "./highlight.js";

export type TextWithHighlights = {
  /** The text to display to the user. */
  text?: string;
  /** The beginning and end of the text that should be highlighted. */
  highlights?: Highlight[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const textWithHighlightsSchema: Schema<TextWithHighlights> = s.object<TextWithHighlights>(
  {
    text: s.optional(s.string()),
    highlights: s.optional(s.array(s.lazy(() => highlightSchema))),
    _keysMap: {
      text: "Text",
      highlights: "Highlights",
    },
  },
  { additionalProperties: s.json() },
);
