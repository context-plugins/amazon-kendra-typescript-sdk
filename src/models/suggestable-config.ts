import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuggestableConfig = {
  /** The name of the document field/attribute. */
  attributeName?: string;
  /**
   * TRUE means the document field/attribute is suggestible, so the contents within the field can be
   * used for query suggestions.
   */
  suggestable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suggestableConfigSchema: Schema<SuggestableConfig> = s.object<SuggestableConfig>(
  {
    attributeName: s.optional(s.string()),
    suggestable: s.optional(s.boolean()),
    _keysMap: {
      attributeName: "AttributeName",
      suggestable: "Suggestable",
    },
  },
  { additionalProperties: s.json() },
);
