import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceToIndexFieldMappingSchema,
  type DataSourceToIndexFieldMapping,
} from "./data-source-to-index-field-mapping.js";
import { nameSchema, type Name } from "./name.js";

export type SalesforceStandardObjectConfiguration = {
  /** The name of the standard object. */
  name: Name;
  /** The name of the field in the standard object table that contains the document contents. */
  documentDataFieldName: string;
  /** The name of the field in the standard object table that contains the document title. */
  documentTitleFieldName?: string;
  /**
   * Maps attributes or field names of the standard object to Amazon Kendra index field names. To
   * create custom fields, use the UpdateIndex API before you map to Salesforce fields. For more
   * information, see Mapping data source fields. The Salesforce data source field names must exist
   * in your Salesforce custom metadata.
   */
  fieldMappings?: DataSourceToIndexFieldMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceStandardObjectConfigurationSchema: Schema<SalesforceStandardObjectConfiguration> =
  s.object<SalesforceStandardObjectConfiguration>(
    {
      name: nameSchema,
      documentDataFieldName: s.string(),
      documentTitleFieldName: s.optional(s.string()),
      fieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
      _keysMap: {
        name: "Name",
        documentDataFieldName: "DocumentDataFieldName",
        documentTitleFieldName: "DocumentTitleFieldName",
        fieldMappings: "FieldMappings",
      },
    },
    { additionalProperties: s.json() },
  );
