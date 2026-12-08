import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeSuggestionsModeSchema,
  type AttributeSuggestionsMode,
} from "./attribute-suggestions-mode.js";
import { suggestableConfigSchema, type SuggestableConfig } from "./suggestable-config.js";

export type AttributeSuggestionsDescribeConfig = {
  /** The list of fields/attributes that you want to set as suggestible for query suggestions. */
  suggestableConfigList?: SuggestableConfig[];
  /**
   * The mode is set to either ACTIVE or INACTIVE. If the Mode for query history is set to ENABLED
   * when calling UpdateQuerySuggestionsConfig and AttributeSuggestionsMode to use fields/attributes
   * is set to ACTIVE, and you haven't set your SuggestionTypes preference to DOCUMENT_ATTRIBUTES,
   * then Amazon Kendra uses the query history.
   */
  attributeSuggestionsMode?: AttributeSuggestionsMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeSuggestionsDescribeConfigSchema: Schema<AttributeSuggestionsDescribeConfig> =
  s.object<AttributeSuggestionsDescribeConfig>(
    {
      suggestableConfigList: s.optional(s.array(s.lazy(() => suggestableConfigSchema))),
      attributeSuggestionsMode: s.optional(s.lazy(() => attributeSuggestionsModeSchema)),
      _keysMap: {
        suggestableConfigList: "SuggestableConfigList",
        attributeSuggestionsMode: "AttributeSuggestionsMode",
      },
    },
    { additionalProperties: s.json() },
  );
