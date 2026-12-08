import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether Amazon Kendra encloses SQL identifiers for tables and column names in double
 * quotes (") when making a database query. By default, Amazon Kendra passes SQL identifiers the way
 * that they are entered into the data source configuration. It does not change the case of
 * identifiers or enclose them in quotes. PostgreSQL internally converts uppercase characters to
 * lower case characters in identifiers unless they are quoted. Choosing this option encloses
 * identifiers in quotes so that PostgreSQL does not convert the character's case. For MySQL
 * databases, you must enable the ansi_quotes
 */
export const QueryIdentifiersEnclosingOption = {
  DoubleQuotes: "DOUBLE_QUOTES",
  None: "NONE",
} as const;
export type QueryIdentifiersEnclosingOption =
  | (typeof QueryIdentifiersEnclosingOption)[keyof typeof QueryIdentifiersEnclosingOption]
  | (string & {});

export const queryIdentifiersEnclosingOptionSchema: EnumSchema<QueryIdentifiersEnclosingOption> =
  s.enumOf<QueryIdentifiersEnclosingOption>(QueryIdentifiersEnclosingOption);
