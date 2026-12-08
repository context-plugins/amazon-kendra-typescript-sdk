import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateQuerySuggestionsBlockListResponse = {
  /** The identifier of the block list. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createQuerySuggestionsBlockListResponseSchema: Schema<CreateQuerySuggestionsBlockListResponse> =
  s.object<CreateQuerySuggestionsBlockListResponse>(
    {
      id: s.optional(s.string()),
      _keysMap: {
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
