import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceToIndexFieldMappingSchema,
  type DataSourceToIndexFieldMapping,
} from "./data-source-to-index-field-mapping.js";
import {
  dataSourceVpcConfigurationSchema,
  type DataSourceVpcConfiguration,
} from "./data-source-vpc-configuration.js";

export type QuipConfiguration = {
  /**
   * The Quip site domain. For example, https://quip-company.quipdomain.com/browse. The domain in
   * this example is "quipdomain".
   */
  domain: string;
  /**
   * The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs
   * that are required to connect to your Quip. The secret must contain a JSON structure with the
   * following keys: accessToken—The token created in Quip. For more information, see Using a Quip
   * data source.
   */
  secretArn: string;
  /** TRUE to index file comments. */
  crawlFileComments?: boolean;
  /** TRUE to index the contents of chat rooms. */
  crawlChatRooms?: boolean;
  /** TRUE to index attachments. */
  crawlAttachments?: boolean;
  /**
   * The identifiers of the Quip folders you want to index. You can find the folder ID in your
   * browser URL when you access your folder in Quip. For example,
   * https://quip-company.quipdomain.com/zlLuOVNSarTL/folder-name. The folder ID in this example is
   * "zlLuOVNSarTL".
   */
  folderIds?: string[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Quip
   * threads to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to Quip fields. For more information, see Mapping data source fields. The Quip
   * field names must exist in your Quip custom metadata.
   */
  threadFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Quip
   * messages to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to Quip fields. For more information, see Mapping data source fields. The Quip
   * field names must exist in your Quip custom metadata.
   */
  messageFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Quip
   * attachments to Amazon Kendra index field names. To create custom fields, use the UpdateIndex
   * API before you map to Quip fields. For more information, see Mapping data source fields. The
   * Quip field names must exist in your Quip custom metadata.
   */
  attachmentFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of regular expression patterns to include certain files in your Quip file system. Files
   * that match the patterns are included in the index. Files that don't match the patterns are
   * excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern,
   * the exclusion pattern takes precedence, and the file isn't included in the index.
   */
  inclusionPatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain files in your Quip file system. Files
   * that match the patterns are excluded from the index. Files that don’t match the patterns are
   * included in the index. If a file matches both an inclusion pattern and an exclusion pattern,
   * the exclusion pattern takes precedence, and the file isn't included in the index.
   */
  exclusionPatterns?: string[];
  vpcConfiguration?: DataSourceVpcConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quipConfigurationSchema: Schema<QuipConfiguration> = s.object<QuipConfiguration>(
  {
    domain: s.string(),
    secretArn: s.string(),
    crawlFileComments: s.optional(s.boolean()),
    crawlChatRooms: s.optional(s.boolean()),
    crawlAttachments: s.optional(s.boolean()),
    folderIds: s.optional(s.array(s.string())),
    threadFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    messageFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    attachmentFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    inclusionPatterns: s.optional(s.array(s.string())),
    exclusionPatterns: s.optional(s.array(s.string())),
    vpcConfiguration: s.optional(s.lazy(() => dataSourceVpcConfigurationSchema)),
    _keysMap: {
      domain: "Domain",
      secretArn: "SecretArn",
      crawlFileComments: "CrawlFileComments",
      crawlChatRooms: "CrawlChatRooms",
      crawlAttachments: "CrawlAttachments",
      folderIds: "FolderIds",
      threadFieldMappings: "ThreadFieldMappings",
      messageFieldMappings: "MessageFieldMappings",
      attachmentFieldMappings: "AttachmentFieldMappings",
      inclusionPatterns: "InclusionPatterns",
      exclusionPatterns: "ExclusionPatterns",
      vpcConfiguration: "VpcConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
