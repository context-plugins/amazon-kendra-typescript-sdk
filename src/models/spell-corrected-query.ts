import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { correctionSchema, type Correction } from "./correction.js";

export type SpellCorrectedQuery = {
  /** The query with the suggested spell corrections. */
  suggestedQueryText?: string;
  /** The corrected misspelled word or words in a query. */
  corrections?: Correction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spellCorrectedQuerySchema: Schema<SpellCorrectedQuery> = s.object<SpellCorrectedQuery>(
  {
    suggestedQueryText: s.optional(s.string()),
    corrections: s.optional(s.array(s.lazy(() => correctionSchema))),
    _keysMap: {
      suggestedQueryText: "SuggestedQueryText",
      corrections: "Corrections",
    },
  },
  { additionalProperties: s.json() },
);
