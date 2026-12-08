import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClearQuerySuggestionsRequest = {
  /** The identifier of the index you want to clear query suggestions from. */
  indexId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clearQuerySuggestionsRequestSchema: Schema<ClearQuerySuggestionsRequest> =
  s.object<ClearQuerySuggestionsRequest>(
    {
      indexId: s.string(),
      _keysMap: {
        indexId: "IndexId",
      },
    },
    { additionalProperties: s.json() },
  );
