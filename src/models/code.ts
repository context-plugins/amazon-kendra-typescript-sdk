import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The code used to show the type of warning for the query. */
export const Code = {
  QueryLanguageInvalidSyntax: "QUERY_LANGUAGE_INVALID_SYNTAX",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
