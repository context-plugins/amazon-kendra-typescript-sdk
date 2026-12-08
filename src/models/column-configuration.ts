import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceToIndexFieldMappingSchema,
  type DataSourceToIndexFieldMapping,
} from "./data-source-to-index-field-mapping.js";

export type ColumnConfiguration = {
  /** The column that provides the document's identifier. */
  documentIdColumnName: string;
  /** The column that contains the contents of the document. */
  documentDataColumnName: string;
  /** The column that contains the title of the document. */
  documentTitleColumnName?: string;
  /**
   * An array of objects that map database column names to the corresponding fields in an index. You
   * must first create the fields in the index using the UpdateIndex API.
   */
  fieldMappings?: DataSourceToIndexFieldMapping[];
  /** One to five columns that indicate when a document in the database has changed. */
  changeDetectingColumns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnConfigurationSchema: Schema<ColumnConfiguration> = s.object<ColumnConfiguration>(
  {
    documentIdColumnName: s.string(),
    documentDataColumnName: s.string(),
    documentTitleColumnName: s.optional(s.string()),
    fieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    changeDetectingColumns: s.array(s.string()),
    _keysMap: {
      documentIdColumnName: "DocumentIdColumnName",
      documentDataColumnName: "DocumentDataColumnName",
      documentTitleColumnName: "DocumentTitleColumnName",
      fieldMappings: "FieldMappings",
      changeDetectingColumns: "ChangeDetectingColumns",
    },
  },
  { additionalProperties: s.json() },
);
