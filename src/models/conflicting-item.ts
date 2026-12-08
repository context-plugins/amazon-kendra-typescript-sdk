import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConflictingItem = {
  /** The text of the conflicting query. */
  queryText?: string;
  /** The name for the set of featured results that the conflicting query belongs to. */
  setName?: string;
  /** The identifier of the set of featured results that the conflicting query belongs to. */
  setId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictingItemSchema: Schema<ConflictingItem> = s.object<ConflictingItem>(
  {
    queryText: s.optional(s.string()),
    setName: s.optional(s.string()),
    setId: s.optional(s.string()),
    _keysMap: {
      queryText: "QueryText",
      setName: "SetName",
      setId: "SetId",
    },
  },
  { additionalProperties: s.json() },
);
