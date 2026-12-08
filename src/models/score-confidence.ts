import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A relative ranking for how relevant the response is to the query. */
export const ScoreConfidence = {
  VeryHigh: "VERY_HIGH",
  High: "HIGH",
  Medium: "MEDIUM",
  Low: "LOW",
  NotAvailable: "NOT_AVAILABLE",
} as const;
export type ScoreConfidence = (typeof ScoreConfidence)[keyof typeof ScoreConfidence] | (string & {});

export const scoreConfidenceSchema: EnumSchema<ScoreConfidence> = s.enumOf<ScoreConfidence>(ScoreConfidence);
