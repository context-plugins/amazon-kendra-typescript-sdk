import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceFieldNameConfluenceSpaceToIndexFieldMappingSchema,
  type DataSourceFieldNameConfluenceSpaceToIndexFieldMapping,
} from "./data-source-field-name-confluence-space-to-index-field-mapping.js";

export type ConfluenceSpaceToIndexFieldMapping = {
  /** The name of the field in the data source. */
  dataSourceFieldName?: DataSourceFieldNameConfluenceSpaceToIndexFieldMapping;
  /**
   * The format for date fields in the data source. If the field specified in DataSourceFieldName is
   * a date field you must specify the date format. If the field is not a date field, an exception
   * is thrown.
   */
  dateFieldFormat?: string;
  /**
   * The name of the index field to map to the Confluence data source field. The index field type
   * must match the Confluence field type.
   */
  indexFieldName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confluenceSpaceToIndexFieldMappingSchema: Schema<ConfluenceSpaceToIndexFieldMapping> =
  s.object<ConfluenceSpaceToIndexFieldMapping>(
    {
      dataSourceFieldName: s.optional(
        s.lazy(() => dataSourceFieldNameConfluenceSpaceToIndexFieldMappingSchema),
      ),
      dateFieldFormat: s.optional(s.string()),
      indexFieldName: s.optional(s.string()),
      _keysMap: {
        dataSourceFieldName: "DataSourceFieldName",
        dateFieldFormat: "DateFieldFormat",
        indexFieldName: "IndexFieldName",
      },
    },
    { additionalProperties: s.json() },
  );
