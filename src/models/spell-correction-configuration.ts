import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SpellCorrectionConfiguration = {
  /** TRUE to suggest spell corrections for queries. */
  includeQuerySpellCheckSuggestions: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spellCorrectionConfigurationSchema: Schema<SpellCorrectionConfiguration> =
  s.object<SpellCorrectionConfiguration>(
    {
      includeQuerySpellCheckSuggestions: s.boolean(),
      _keysMap: {
        includeQuerySpellCheckSuggestions: "IncludeQuerySpellCheckSuggestions",
      },
    },
    { additionalProperties: s.json() },
  );
