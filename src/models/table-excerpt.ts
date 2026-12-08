import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tableRowSchema, type TableRow } from "./table-row.js";

export type TableExcerpt = {
  /** A list of rows in the table excerpt. */
  rows?: TableRow[];
  /** A count of the number of rows in the original table within the document. */
  totalNumberOfRows?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableExcerptSchema: Schema<TableExcerpt> = s.object<TableExcerpt>(
  {
    rows: s.optional(s.array(s.lazy(() => tableRowSchema))),
    totalNumberOfRows: s.optional(s.int()),
    _keysMap: {
      rows: "Rows",
      totalNumberOfRows: "TotalNumberOfRows",
    },
  },
  { additionalProperties: s.json() },
);
