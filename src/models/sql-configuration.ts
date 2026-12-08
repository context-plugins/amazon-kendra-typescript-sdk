import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  queryIdentifiersEnclosingOptionSchema,
  type QueryIdentifiersEnclosingOption,
} from "./query-identifiers-enclosing-option.js";

export type SqlConfiguration = {
  /**
   * Determines whether Amazon Kendra encloses SQL identifiers for tables and column names in double
   * quotes (") when making a database query. By default, Amazon Kendra passes SQL identifiers the
   * way that they are entered into the data source configuration. It does not change the case of
   * identifiers or enclose them in quotes. PostgreSQL internally converts uppercase characters to
   * lower case characters in identifiers unless they are quoted. Choosing this option encloses
   * identifiers in quotes so that PostgreSQL does not convert the character's case. For MySQL
   * databases, you must enable the ansi_quotes
   */
  queryIdentifiersEnclosingOption?: QueryIdentifiersEnclosingOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sqlConfigurationSchema: Schema<SqlConfiguration> = s.object<SqlConfiguration>(
  {
    queryIdentifiersEnclosingOption: s.optional(s.lazy(() => queryIdentifiersEnclosingOptionSchema)),
    _keysMap: {
      queryIdentifiersEnclosingOption: "QueryIdentifiersEnclosingOption",
    },
  },
  { additionalProperties: s.json() },
);
