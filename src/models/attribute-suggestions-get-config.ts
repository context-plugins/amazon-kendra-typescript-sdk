import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeFilterSchema, type AttributeFilter } from "./attribute-filter.js";
import { userContextSchema, type UserContext } from "./user-context.js";

export type AttributeSuggestionsGetConfig = {
  /**
   * The list of document field/attribute keys or field names to use for query suggestions. If the
   * content within any of the fields match what your user starts typing as their query, then the
   * field content is returned as a query suggestion.
   */
  suggestionAttributes?: string[];
  /**
   * The list of additional document field/attribute keys or field names to include in the response.
   * You can use additional fields to provide extra information in the response. Additional fields
   * are not used to based suggestions on.
   */
  additionalResponseAttributes?: string[];
  attributeFilter?: AttributeFilter;
  userContext?: UserContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeSuggestionsGetConfigSchema: Schema<AttributeSuggestionsGetConfig> =
  s.object<AttributeSuggestionsGetConfig>(
    {
      suggestionAttributes: s.optional(s.array(s.string())),
      additionalResponseAttributes: s.optional(s.array(s.string())),
      attributeFilter: s.optional(s.lazy(() => attributeFilterSchema)),
      userContext: s.optional(s.lazy(() => userContextSchema)),
      _keysMap: {
        suggestionAttributes: "SuggestionAttributes",
        additionalResponseAttributes: "AdditionalResponseAttributes",
        attributeFilter: "AttributeFilter",
        userContext: "UserContext",
      },
    },
    { additionalProperties: s.json() },
  );
