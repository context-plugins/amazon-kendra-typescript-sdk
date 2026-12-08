import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceToIndexFieldMappingSchema,
  type DataSourceToIndexFieldMapping,
} from "./data-source-to-index-field-mapping.js";

export type ServiceNowServiceCatalogConfiguration = {
  /** TRUE to index attachments to service catalog items. */
  crawlAttachments?: boolean;
  /**
   * A list of regular expression patterns to include certain attachments of catalogs in your
   * ServiceNow. Item that match the patterns are included in the index. Items that don't match the
   * patterns are excluded from the index. If an item matches both an inclusion and exclusion
   * pattern, the exclusion pattern takes precedence and the item isn't included in the index. The
   * regex is applied to the file name of the attachment.
   */
  includeAttachmentFilePatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain attachments of catalogs in your
   * ServiceNow. Item that match the patterns are excluded from the index. Items that don't match
   * the patterns are included in the index. If an item matches both an inclusion and exclusion
   * pattern, the exclusion pattern takes precedence and the item isn't included in the index. The
   * regex is applied to the file name of the attachment.
   */
  excludeAttachmentFilePatterns?: string[];
  /**
   * The name of the ServiceNow field that is mapped to the index document contents field in the
   * Amazon Kendra index.
   */
  documentDataFieldName: string;
  /** The name of the ServiceNow field that is mapped to the index document title field. */
  documentTitleFieldName?: string;
  /**
   * Maps attributes or field names of catalogs to Amazon Kendra index field names. To create custom
   * fields, use the UpdateIndex API before you map to ServiceNow fields. For more information, see
   * Mapping data source fields. The ServiceNow data source field names must exist in your
   * ServiceNow custom metadata.
   */
  fieldMappings?: DataSourceToIndexFieldMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceNowServiceCatalogConfigurationSchema: Schema<ServiceNowServiceCatalogConfiguration> =
  s.object<ServiceNowServiceCatalogConfiguration>(
    {
      crawlAttachments: s.optional(s.boolean()),
      includeAttachmentFilePatterns: s.optional(s.array(s.string())),
      excludeAttachmentFilePatterns: s.optional(s.array(s.string())),
      documentDataFieldName: s.string(),
      documentTitleFieldName: s.optional(s.string()),
      fieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
      _keysMap: {
        crawlAttachments: "CrawlAttachments",
        includeAttachmentFilePatterns: "IncludeAttachmentFilePatterns",
        excludeAttachmentFilePatterns: "ExcludeAttachmentFilePatterns",
        documentDataFieldName: "DocumentDataFieldName",
        documentTitleFieldName: "DocumentTitleFieldName",
        fieldMappings: "FieldMappings",
      },
    },
    { additionalProperties: s.json() },
  );
