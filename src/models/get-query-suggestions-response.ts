import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { suggestionSchema, type Suggestion } from "./suggestion.js";

export type GetQuerySuggestionsResponse = {
  /** The identifier for a list of query suggestions for an index. */
  querySuggestionsId?: string;
  /** A list of query suggestions for an index. */
  suggestions?: Suggestion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQuerySuggestionsResponseSchema: Schema<GetQuerySuggestionsResponse> =
  s.object<GetQuerySuggestionsResponse>(
    {
      querySuggestionsId: s.optional(s.string()),
      suggestions: s.optional(s.array(s.lazy(() => suggestionSchema))),
      _keysMap: {
        querySuggestionsId: "QuerySuggestionsId",
        suggestions: "Suggestions",
      },
    },
    { additionalProperties: s.json() },
  );
