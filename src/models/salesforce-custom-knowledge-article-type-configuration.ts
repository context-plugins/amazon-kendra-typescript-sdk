import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceToIndexFieldMappingSchema,
  type DataSourceToIndexFieldMapping,
} from "./data-source-to-index-field-mapping.js";

export type SalesforceCustomKnowledgeArticleTypeConfiguration = {
  /** The name of the configuration. */
  name: string;
  /**
   * The name of the field in the custom knowledge article that contains the document data to index.
   */
  documentDataFieldName: string;
  /** The name of the field in the custom knowledge article that contains the document title. */
  documentTitleFieldName?: string;
  /**
   * Maps attributes or field names of the custom knowledge article to Amazon Kendra index field
   * names. To create custom fields, use the UpdateIndex API before you map to Salesforce fields.
   * For more information, see Mapping data source fields. The Salesforce data source field names
   * must exist in your Salesforce custom metadata.
   */
  fieldMappings?: DataSourceToIndexFieldMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceCustomKnowledgeArticleTypeConfigurationSchema: Schema<SalesforceCustomKnowledgeArticleTypeConfiguration> =
  s.object<SalesforceCustomKnowledgeArticleTypeConfiguration>(
    {
      name: s.string(),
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
