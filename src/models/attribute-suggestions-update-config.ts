import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeSuggestionsModeAttributeSuggestionsUpdateConfigSchema,
  type AttributeSuggestionsModeAttributeSuggestionsUpdateConfig,
} from "./attribute-suggestions-mode-attribute-suggestions-update-config.js";
import { suggestableConfigSchema, type SuggestableConfig } from "./suggestable-config.js";

export type AttributeSuggestionsUpdateConfig = {
  /** The list of fields/attributes that you want to set as suggestible for query suggestions. */
  suggestableConfigList?: SuggestableConfig[];
  /**
   * You can set the mode to ACTIVE or INACTIVE. You must also set SuggestionTypes as either QUERY
   * or DOCUMENT_ATTRIBUTES and then call GetQuerySuggestions. If Mode to use query history is set
   * to ENABLED when calling UpdateQuerySuggestionsConfig and AttributeSuggestionsMode to use
   * fields/attributes is set to ACTIVE, and you haven't set your SuggestionTypes preference to
   * DOCUMENT_ATTRIBUTES, then Amazon Kendra uses the query history.
   */
  attributeSuggestionsMode?: AttributeSuggestionsModeAttributeSuggestionsUpdateConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeSuggestionsUpdateConfigSchema: Schema<AttributeSuggestionsUpdateConfig> =
  s.object<AttributeSuggestionsUpdateConfig>(
    {
      suggestableConfigList: s.optional(s.array(s.lazy(() => suggestableConfigSchema))),
      attributeSuggestionsMode: s.optional(
        s.lazy(() => attributeSuggestionsModeAttributeSuggestionsUpdateConfigSchema),
      ),
      _keysMap: {
        suggestableConfigList: "SuggestableConfigList",
        attributeSuggestionsMode: "AttributeSuggestionsMode",
      },
    },
    { additionalProperties: s.json() },
  );
