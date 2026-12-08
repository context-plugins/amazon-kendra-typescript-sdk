import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TableCell = {
  /**
   * The actual value or content within a table cell. A table cell could contain a date value of a
   * year, or a string value of text, for example.
   */
  value?: string;
  /**
   * TRUE if the response of the table cell is the top answer. This is the cell value or content
   * with the highest confidence score or is the most relevant to the query.
   */
  topAnswer?: boolean;
  /**
   * TRUE means that the table cell has a high enough confidence and is relevant to the query, so
   * the value or content should be highlighted.
   */
  highlighted?: boolean;
  /** TRUE means that the table cell should be treated as a header. */
  header?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableCellSchema: Schema<TableCell> = s.object<TableCell>(
  {
    value: s.optional(s.string()),
    topAnswer: s.optional(s.boolean()),
    highlighted: s.optional(s.boolean()),
    header: s.optional(s.boolean()),
    _keysMap: {
      value: "Value",
      topAnswer: "TopAnswer",
      highlighted: "Highlighted",
      header: "Header",
    },
  },
  { additionalProperties: s.json() },
);
