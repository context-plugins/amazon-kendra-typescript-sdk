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

export type BoxConfiguration = {
  /**
   * The identifier of the Box Enterprise platform. You can find the enterprise ID in the Box
   * Developer Console settings or when you create an app in Box and download your authentication
   * credentials. For example, 801234567.
   */
  enterpriseId: string;
  /**
   * The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs
   * required to connect to your Box platform. The secret must contain a JSON structure with the
   * following keys: clientID—The identifier of the client OAuth 2.0 authentication application
   * created in Box. clientSecret—A set of characters known only to the OAuth 2.0 authentication
   * application created in Box. publicKeyId—The identifier of the public key contained within an
   * identity certificate. privateKey—A set of characters that make up an encryption key.
   * passphrase—A set of characters that act like a passwo
   */
  secretArn: string;
  /**
   * TRUE to use the Slack change log to determine which documents require updating in the index.
   * Depending on the data source change log's size, it may take longer for Amazon Kendra to use the
   * change log than to scan all of your documents.
   */
  useChangeLog?: boolean;
  /** TRUE to index comments. */
  crawlComments?: boolean;
  /** TRUE to index the contents of tasks. */
  crawlTasks?: boolean;
  /** TRUE to index web links. */
  crawlWebLinks?: boolean;
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Box files
   * to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API before you
   * map to Box fields. For more information, see Mapping data source fields. The Box field names
   * must exist in your Box custom metadata.
   */
  fileFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Box tasks
   * to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API before you
   * map to Box fields. For more information, see Mapping data source fields. The Box field names
   * must exist in your Box custom metadata.
   */
  taskFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Box
   * comments to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to Box fields. For more information, see Mapping data source fields. The Box
   * field names must exist in your Box custom metadata.
   */
  commentFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Box web
   * links to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to Box fields. For more information, see Mapping data source fields. The Box
   * field names must exist in your Box custom metadata.
   */
  webLinkFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of regular expression patterns to include certain files and folders in your Box
   * platform. Files and folders that match the patterns are included in the index. Files and
   * folders that don't match the patterns are excluded from the index. If a file or folder matches
   * both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file or
   * folder isn't included in the index.
   */
  inclusionPatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain files and folders from your Box
   * platform. Files and folders that match the patterns are excluded from the index.Files and
   * folders that don't match the patterns are included in the index. If a file or folder matches
   * both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file or
   * folder isn't included in the index.
   */
  exclusionPatterns?: string[];
  vpcConfiguration?: DataSourceVpcConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const boxConfigurationSchema: Schema<BoxConfiguration> = s.object<BoxConfiguration>(
  {
    enterpriseId: s.string(),
    secretArn: s.string(),
    useChangeLog: s.optional(s.boolean()),
    crawlComments: s.optional(s.boolean()),
    crawlTasks: s.optional(s.boolean()),
    crawlWebLinks: s.optional(s.boolean()),
    fileFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    taskFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    commentFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    webLinkFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    inclusionPatterns: s.optional(s.array(s.string())),
    exclusionPatterns: s.optional(s.array(s.string())),
    vpcConfiguration: s.optional(s.lazy(() => dataSourceVpcConfigurationSchema)),
    _keysMap: {
      enterpriseId: "EnterpriseId",
      secretArn: "SecretArn",
      useChangeLog: "UseChangeLog",
      crawlComments: "CrawlComments",
      crawlTasks: "CrawlTasks",
      crawlWebLinks: "CrawlWebLinks",
      fileFieldMappings: "FileFieldMappings",
      taskFieldMappings: "TaskFieldMappings",
      commentFieldMappings: "CommentFieldMappings",
      webLinkFieldMappings: "WebLinkFieldMappings",
      inclusionPatterns: "InclusionPatterns",
      exclusionPatterns: "ExclusionPatterns",
      vpcConfiguration: "VpcConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
