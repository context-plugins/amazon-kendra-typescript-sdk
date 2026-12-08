import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceToIndexFieldMappingSchema,
  type DataSourceToIndexFieldMapping,
} from "./data-source-to-index-field-mapping.js";
import { includeFilterTypeSchema, type IncludeFilterType } from "./include-filter-type.js";

export type SalesforceChatterFeedConfiguration = {
  /**
   * The name of the column in the Salesforce FeedItem table that contains the content to index.
   * Typically this is the Body column.
   */
  documentDataFieldName: string;
  /**
   * The name of the column in the Salesforce FeedItem table that contains the title of the
   * document. This is typically the Title column.
   */
  documentTitleFieldName?: string;
  /** Maps fields from a Salesforce chatter feed into Amazon Kendra index fields. */
  fieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * Filters the documents in the feed based on status of the user. When you specify ACTIVE_USERS
   * only documents from users who have an active account are indexed. When you specify
   * STANDARD_USER only documents for Salesforce standard users are documented. You can specify
   * both.
   */
  includeFilterTypes?: IncludeFilterType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceChatterFeedConfigurationSchema: Schema<SalesforceChatterFeedConfiguration> =
  s.object<SalesforceChatterFeedConfiguration>(
    {
      documentDataFieldName: s.string(),
      documentTitleFieldName: s.optional(s.string()),
      fieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
      includeFilterTypes: s.optional(s.array(s.lazy(() => includeFilterTypeSchema))),
      _keysMap: {
        documentDataFieldName: "DocumentDataFieldName",
        documentTitleFieldName: "DocumentTitleFieldName",
        fieldMappings: "FieldMappings",
        includeFilterTypes: "IncludeFilterTypes",
      },
    },
    { additionalProperties: s.json() },
  );
