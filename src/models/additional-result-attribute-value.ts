import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { textWithHighlightsSchema, type TextWithHighlights } from "./text-with-highlights.js";

export type AdditionalResultAttributeValue = {
  textWithHighlightsValue?: TextWithHighlights;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const additionalResultAttributeValueSchema: Schema<AdditionalResultAttributeValue> =
  s.object<AdditionalResultAttributeValue>(
    {
      textWithHighlightsValue: s.optional(s.lazy(() => textWithHighlightsSchema)),
      _keysMap: {
        textWithHighlightsValue: "TextWithHighlightsValue",
      },
    },
    { additionalProperties: s.json() },
  );
