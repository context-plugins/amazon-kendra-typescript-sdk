import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scoreConfidenceSchema, type ScoreConfidence } from "./score-confidence.js";

export type ScoreAttributes = {
  /** A relative ranking for how relevant the response is to the query. */
  scoreConfidence?: ScoreConfidence;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scoreAttributesSchema: Schema<ScoreAttributes> = s.object<ScoreAttributes>(
  {
    scoreConfidence: s.optional(s.lazy(() => scoreConfidenceSchema)),
    _keysMap: {
      scoreConfidence: "ScoreConfidence",
    },
  },
  { additionalProperties: s.json() },
);
