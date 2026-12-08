import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Correction = {
  /** The zero-based location in the response string or text where the corrected word starts. */
  beginOffset?: number;
  /** The zero-based location in the response string or text where the corrected word ends. */
  endOffset?: number;
  /** The string or text of a misspelled word in a query. */
  term?: string;
  /** The string or text of a corrected misspelled word in a query. */
  correctedTerm?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const correctionSchema: Schema<Correction> = s.object<Correction>(
  {
    beginOffset: s.optional(s.int()),
    endOffset: s.optional(s.int()),
    term: s.optional(s.string()),
    correctedTerm: s.optional(s.string()),
    _keysMap: {
      beginOffset: "BeginOffset",
      endOffset: "EndOffset",
      term: "Term",
      correctedTerm: "CorrectedTerm",
    },
  },
  { additionalProperties: s.json() },
);
