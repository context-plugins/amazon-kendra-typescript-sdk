import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateIndexResponse = {
  /**
   * The identifier of the index. Use this identifier when you query an index, set up a data source,
   * or index a document.
   */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIndexResponseSchema: Schema<CreateIndexResponse> = s.object<CreateIndexResponse>(
  {
    id: s.optional(s.string()),
    _keysMap: {
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
