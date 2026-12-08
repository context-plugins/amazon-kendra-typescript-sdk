import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tableCellSchema, type TableCell } from "./table-cell.js";

export type TableRow = {
  /** A list of table cells in a row. */
  cells?: TableCell[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableRowSchema: Schema<TableRow> = s.object<TableRow>(
  {
    cells: s.optional(s.array(s.lazy(() => tableCellSchema))),
    _keysMap: {
      cells: "Cells",
    },
  },
  { additionalProperties: s.json() },
);
