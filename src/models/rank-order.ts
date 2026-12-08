import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines how values should be interpreted. When the RankOrder field is ASCENDING, higher
 * numbers are better. For example, a document with a rating score of 10 is higher ranking than a
 * document with a rating score of 1. When the RankOrder field is DESCENDING, lower numbers are
 * better. For example, in a task tracking application, a priority 1 task is more important than a
 * priority 5 task. Only applies to LONG fields.
 */
export const RankOrder = {
  Ascending: "ASCENDING",
  Descending: "DESCENDING",
} as const;
export type RankOrder = (typeof RankOrder)[keyof typeof RankOrder] | (string & {});

export const rankOrderSchema: EnumSchema<RankOrder> = s.enumOf<RankOrder>(RankOrder);
