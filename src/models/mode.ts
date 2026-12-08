import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether query suggestions are currently in ENABLED mode or LEARN_ONLY mode. By default, Amazon
 * Kendra enables query suggestions.LEARN_ONLY turns off query suggestions for your users. You can
 * change the mode using the UpdateQuerySuggestionsConfig API.
 */
export const Mode = {
  Enabled: "ENABLED",
  LearnOnly: "LEARN_ONLY",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
