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
import { entityFilterSchema, type EntityFilter } from "./entity-filter.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";

export type AlfrescoConfiguration = {
  /** The URL of the Alfresco site. For example, https://hostname:8080. */
  siteUrl: string;
  /** The identifier of the Alfresco site. For example, my-site. */
  siteId: string;
  /**
   * The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs
   * required to connect to your Alfresco data source. The secret must contain a JSON structure with
   * the following keys: username—The user name of the Alfresco account. password—The password of
   * the Alfresco account.
   */
  secretArn: string;
  sslCertificateS3Path: S3Path;
  /** TRUE to index shared files. */
  crawlSystemFolders?: boolean;
  /** TRUE to index comments of blogs and other content. */
  crawlComments?: boolean;
  /**
   * Specify whether to index document libraries, wikis, or blogs. You can specify one or more of
   * these options.
   */
  entityFilter?: EntityFilter[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Alfresco
   * document libraries to Amazon Kendra index field names. To create custom fields, use the
   * UpdateIndex API before you map to Alfresco fields. For more information, see Mapping data
   * source fields. The Alfresco data source field names must exist in your Alfresco custom
   * metadata.
   */
  documentLibraryFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Alfresco
   * blogs to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to Alfresco fields. For more information, see Mapping data source fields. The
   * Alfresco data source field names must exist in your Alfresco custom metadata.
   */
  blogFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Alfresco
   * wikis to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to Alfresco fields. For more information, see Mapping data source fields. The
   * Alfresco data source field names must exist in your Alfresco custom metadata.
   */
  wikiFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of regular expression patterns to include certain files in your Alfresco data source.
   * Files that match the patterns are included in the index. Files that don't match the patterns
   * are excluded from the index. If a file matches both an inclusion pattern and an exclusion
   * pattern, the exclusion pattern takes precedence and the file isn't included in the index.
   */
  inclusionPatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain files in your Alfresco data source.
   * Files that match the patterns are excluded from the index. Files that don't match the patterns
   * are included in the index. If a file matches both an inclusion pattern and an exclusion
   * pattern, the exclusion pattern takes precedence and the file isn't included in the index.
   */
  exclusionPatterns?: string[];
  vpcConfiguration?: DataSourceVpcConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alfrescoConfigurationSchema: Schema<AlfrescoConfiguration> = s.object<AlfrescoConfiguration>(
  {
    siteUrl: s.string(),
    siteId: s.string(),
    secretArn: s.string(),
    sslCertificateS3Path: s3PathSchema,
    crawlSystemFolders: s.optional(s.boolean()),
    crawlComments: s.optional(s.boolean()),
    entityFilter: s.optional(s.array(s.lazy(() => entityFilterSchema))),
    documentLibraryFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    blogFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    wikiFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    inclusionPatterns: s.optional(s.array(s.string())),
    exclusionPatterns: s.optional(s.array(s.string())),
    vpcConfiguration: s.optional(s.lazy(() => dataSourceVpcConfigurationSchema)),
    _keysMap: {
      siteUrl: "SiteUrl",
      siteId: "SiteId",
      secretArn: "SecretArn",
      sslCertificateS3Path: "SslCertificateS3Path",
      crawlSystemFolders: "CrawlSystemFolders",
      crawlComments: "CrawlComments",
      entityFilter: "EntityFilter",
      documentLibraryFieldMappings: "DocumentLibraryFieldMappings",
      blogFieldMappings: "BlogFieldMappings",
      wikiFieldMappings: "WikiFieldMappings",
      inclusionPatterns: "InclusionPatterns",
      exclusionPatterns: "ExclusionPatterns",
      vpcConfiguration: "VpcConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
