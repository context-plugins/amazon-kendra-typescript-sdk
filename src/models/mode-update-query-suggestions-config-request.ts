import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set the mode to ENABLED or LEARN_ONLY. By default, Amazon Kendra enables query suggestions.
 * LEARN_ONLY mode allows you to turn off query suggestions. You can to update this at any time. In
 * LEARN_ONLY mode, Amazon Kendra continues to learn from new queries to keep suggestions up to date
 * for when you are ready to switch to ENABLED mode again.
 */
export const ModeUpdateQuerySuggestionsConfigRequest = {
  Enabled: "ENABLED",
  LearnOnly: "LEARN_ONLY",
} as const;
export type ModeUpdateQuerySuggestionsConfigRequest =
  | (typeof ModeUpdateQuerySuggestionsConfigRequest)[keyof typeof ModeUpdateQuerySuggestionsConfigRequest]
  | (string & {});

export const modeUpdateQuerySuggestionsConfigRequestSchema: EnumSchema<ModeUpdateQuerySuggestionsConfigRequest> =
  s.enumOf<ModeUpdateQuerySuggestionsConfigRequest>(ModeUpdateQuerySuggestionsConfigRequest);
