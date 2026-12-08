import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeSuggestionsGetConfigSchema,
  type AttributeSuggestionsGetConfig,
} from "./attribute-suggestions-get-config.js";
import { suggestionTypeSchema, type SuggestionType } from "./suggestion-type.js";

export type GetQuerySuggestionsRequest = {
  /** The identifier of the index you want to get query suggestions from. */
  indexId: string;
  /**
   * The text of a user's query to generate query suggestions. A query is suggested if the query
   * prefix matches what a user starts to type as their query. Amazon Kendra does not show any
   * suggestions if a user types fewer than two characters or more than 60 characters. A query must
   * also have at least one search result and contain at least one word of more than four
   * characters.
   */
  queryText: string;
  /** The maximum number of query suggestions you want to show to your users. */
  maxSuggestionsCount?: number;
  /**
   * The suggestions type to base query suggestions on. The suggestion types are query history or
   * document fields/attributes. You can set one type or the other. If you set query history as your
   * suggestions type, Amazon Kendra suggests queries relevant to your users based on popular
   * queries in the query history. If you set document fields/attributes as your suggestions type,
   * Amazon Kendra suggests queries relevant to your users based on the contents of document fields.
   */
  suggestionTypes?: SuggestionType[];
  attributeSuggestionsConfig?: AttributeSuggestionsGetConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQuerySuggestionsRequestSchema: Schema<GetQuerySuggestionsRequest> =
  s.object<GetQuerySuggestionsRequest>(
    {
      indexId: s.string(),
      queryText: s.string(),
      maxSuggestionsCount: s.optional(s.int()),
      suggestionTypes: s.optional(s.array(s.lazy(() => suggestionTypeSchema))),
      attributeSuggestionsConfig: s.optional(s.lazy(() => attributeSuggestionsGetConfigSchema)),
      _keysMap: {
        indexId: "IndexId",
        queryText: "QueryText",
        maxSuggestionsCount: "MaxSuggestionsCount",
        suggestionTypes: "SuggestionTypes",
        attributeSuggestionsConfig: "AttributeSuggestionsConfig",
      },
    },
    { additionalProperties: s.json() },
  );
