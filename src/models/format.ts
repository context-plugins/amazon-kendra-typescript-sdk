import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the Type of document within the response is ANSWER, then it is either a TABLE answer or TEXT
 * answer. If it's a table answer, a table excerpt is returned in TableExcerpt. If it's a text
 * answer, a text excerpt is returned in DocumentExcerpt.
 */
export const Format = {
  Table: "TABLE",
  Text: "TEXT",
} as const;
export type Format = (typeof Format)[keyof typeof Format] | (string & {});

export const formatSchema: EnumSchema<Format> = s.enumOf<Format>(Format);
