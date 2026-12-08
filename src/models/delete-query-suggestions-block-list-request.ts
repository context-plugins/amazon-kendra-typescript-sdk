import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteQuerySuggestionsBlockListRequest = {
  /** The identifier of the index for the block list. */
  indexId: string;
  /** The identifier of the block list you want to delete. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteQuerySuggestionsBlockListRequestSchema: Schema<DeleteQuerySuggestionsBlockListRequest> =
  s.object<DeleteQuerySuggestionsBlockListRequest>(
    {
      indexId: s.string(),
      id: s.string(),
      _keysMap: {
        indexId: "IndexId",
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
