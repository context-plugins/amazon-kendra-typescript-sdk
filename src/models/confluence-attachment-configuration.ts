import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  confluenceAttachmentToIndexFieldMappingSchema,
  type ConfluenceAttachmentToIndexFieldMapping,
} from "./confluence-attachment-to-index-field-mapping.js";

export type ConfluenceAttachmentConfiguration = {
  /** TRUE to index attachments of pages and blogs in Confluence. */
  crawlAttachments?: boolean;
  /**
   * Maps attributes or field names of Confluence attachments to Amazon Kendra index field names. To
   * create custom fields, use the UpdateIndex API before you map to Confluence fields. For more
   * information, see Mapping data source fields. The Confluence data source field names must exist
   * in your Confluence custom metadata. If you specify the AttachentFieldMappings parameter, you
   * must specify at least one field mapping.
   */
  attachmentFieldMappings?: ConfluenceAttachmentToIndexFieldMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confluenceAttachmentConfigurationSchema: Schema<ConfluenceAttachmentConfiguration> =
  s.object<ConfluenceAttachmentConfiguration>(
    {
      crawlAttachments: s.optional(s.boolean()),
      attachmentFieldMappings: s.optional(
        s.array(s.lazy(() => confluenceAttachmentToIndexFieldMappingSchema)),
      ),
      _keysMap: {
        crawlAttachments: "CrawlAttachments",
        attachmentFieldMappings: "AttachmentFieldMappings",
      },
    },
    { additionalProperties: s.json() },
  );
