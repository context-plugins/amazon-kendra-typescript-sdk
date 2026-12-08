import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceToIndexFieldMappingSchema,
  type DataSourceToIndexFieldMapping,
} from "./data-source-to-index-field-mapping.js";

export type WorkDocsConfiguration = {
  /**
   * The identifier of the directory corresponding to your WorkDocs site repository. You can find
   * the organization ID in the Directory Service by going to Active Directory, then Directories.
   * Your WorkDocs site directory has an ID, which is the organization ID. You can also set up a new
   * WorkDocs directory in the Directory Service console and enable a WorkDocs site for the
   * directory in the WorkDocs console.
   */
  organizationId: string;
  /**
   * TRUE to include comments on documents in your index. Including comments in your index means
   * each comment is a document that can be searched on. The default is set to FALSE.
   */
  crawlComments?: boolean;
  /**
   * TRUE to use the WorkDocs change log to determine which documents require updating in the index.
   * Depending on the change log's size, it may take longer for Amazon Kendra to use the change log
   * than to scan all of your documents in WorkDocs.
   */
  useChangeLog?: boolean;
  /**
   * A list of regular expression patterns to include certain files in your WorkDocs site
   * repository. Files that match the patterns are included in the index. Files that don't match the
   * patterns are excluded from the index. If a file matches both an inclusion and exclusion
   * pattern, the exclusion pattern takes precedence and the file isn't included in the index.
   */
  inclusionPatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain files in your WorkDocs site
   * repository. Files that match the patterns are excluded from the index. Files that don’t match
   * the patterns are included in the index. If a file matches both an inclusion and exclusion
   * pattern, the exclusion pattern takes precedence and the file isn't included in the index.
   */
  exclusionPatterns?: string[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map WorkDocs data source attributes or
   * field names to Amazon Kendra index field names. To create custom fields, use the UpdateIndex
   * API before you map to WorkDocs fields. For more information, see Mapping data source fields.
   * The WorkDocs data source field names must exist in your WorkDocs custom metadata.
   */
  fieldMappings?: DataSourceToIndexFieldMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workDocsConfigurationSchema: Schema<WorkDocsConfiguration> = s.object<WorkDocsConfiguration>(
  {
    organizationId: s.string(),
    crawlComments: s.optional(s.boolean()),
    useChangeLog: s.optional(s.boolean()),
    inclusionPatterns: s.optional(s.array(s.string())),
    exclusionPatterns: s.optional(s.array(s.string())),
    fieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    _keysMap: {
      organizationId: "OrganizationId",
      crawlComments: "CrawlComments",
      useChangeLog: "UseChangeLog",
      inclusionPatterns: "InclusionPatterns",
      exclusionPatterns: "ExclusionPatterns",
      fieldMappings: "FieldMappings",
    },
  },
  { additionalProperties: s.json() },
);
