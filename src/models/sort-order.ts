import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The order that the results should be returned in. In case of ties, the relevance assigned to the
 * result by Amazon Kendra is used as the tie-breaker.
 */
export const SortOrder = {
  Desc: "DESC",
  Asc: "ASC",
} as const;
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder] | (string & {});

export const sortOrderSchema: EnumSchema<SortOrder> = s.enumOf<SortOrder>(SortOrder);
