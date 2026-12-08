import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conflictingItemSchema, type ConflictingItem } from "./conflicting-item.js";

export type FeaturedResultsConflictException = {
  /** An explanation for the conflicting queries. */
  message?: string;
  /**
   * A list of the conflicting queries, including the query text, the name for the featured results
   * set, and the identifier of the featured results set.
   */
  conflictingItems?: ConflictingItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const featuredResultsConflictExceptionSchema: Schema<FeaturedResultsConflictException> =
  s.object<FeaturedResultsConflictException>(
    {
      message: s.optional(s.string()),
      conflictingItems: s.optional(s.array(s.lazy(() => conflictingItemSchema))),
      _keysMap: {
        message: "Message",
        conflictingItems: "ConflictingItems",
      },
    },
    { additionalProperties: s.json() },
  );
