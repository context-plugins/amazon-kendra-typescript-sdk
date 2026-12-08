import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationTypeSharePointConfigurationSchema,
  type AuthenticationTypeSharePointConfiguration,
} from "./authentication-type-share-point-configuration.js";
import {
  dataSourceToIndexFieldMappingSchema,
  type DataSourceToIndexFieldMapping,
} from "./data-source-to-index-field-mapping.js";
import {
  dataSourceVpcConfigurationSchema,
  type DataSourceVpcConfiguration,
} from "./data-source-vpc-configuration.js";
import { proxyConfigurationSchema, type ProxyConfiguration } from "./proxy-configuration.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";
import { sharePointVersionSchema, type SharePointVersion } from "./share-point-version.js";

export type SharePointConfiguration = {
  /** The version of Microsoft SharePoint that you use. */
  sharePointVersion: SharePointVersion;
  /** The Microsoft SharePoint site URLs for the documents you want to index. */
  urls: string[];
  /**
   * The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the user name and
   * password required to connect to the SharePoint instance. For more information, see Microsoft
   * SharePoint.
   */
  secretArn: string;
  /** TRUE to index document attachments. */
  crawlAttachments?: boolean;
  /**
   * TRUE to use the SharePoint change log to determine which documents require updating in the
   * index. Depending on the change log's size, it may take longer for Amazon Kendra to use the
   * change log than to scan all of your documents in SharePoint.
   */
  useChangeLog?: boolean;
  /**
   * A list of regular expression patterns to include certain documents in your SharePoint.
   * Documents that match the patterns are included in the index. Documents that don't match the
   * patterns are excluded from the index. If a document matches both an inclusion and exclusion
   * pattern, the exclusion pattern takes precedence and the document isn't included in the index.
   * The regex applies to the display URL of the SharePoint document.
   */
  inclusionPatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain documents in your SharePoint.
   * Documents that match the patterns are excluded from the index. Documents that don't match the
   * patterns are included in the index. If a document matches both an inclusion and exclusion
   * pattern, the exclusion pattern takes precedence and the document isn't included in the index.
   * The regex applies to the display URL of the SharePoint document.
   */
  exclusionPatterns?: string[];
  vpcConfiguration?: DataSourceVpcConfiguration;
  /**
   * A list of DataSourceToIndexFieldMapping objects that map SharePoint data source attributes or
   * field names to Amazon Kendra index field names. To create custom fields, use the UpdateIndex
   * API before you map to SharePoint fields. For more information, see Mapping data source fields.
   * The SharePoint data source field names must exist in your SharePoint custom metadata.
   */
  fieldMappings?: DataSourceToIndexFieldMapping[];
  /** The Microsoft SharePoint attribute field that contains the title of the document. */
  documentTitleFieldName?: string;
  /** TRUE to disable local groups information. */
  disableLocalGroups?: boolean;
  sslCertificateS3Path?: S3Path;
  /**
   * Whether you want to connect to SharePoint Online using basic authentication of user name and
   * password, or OAuth authentication of user name, password, client ID, and client secret, or AD
   * App-only authentication of client secret.
   */
  authenticationType?: AuthenticationTypeSharePointConfiguration;
  proxyConfiguration?: ProxyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sharePointConfigurationSchema: Schema<SharePointConfiguration> =
  s.object<SharePointConfiguration>(
    {
      sharePointVersion: sharePointVersionSchema,
      urls: s.array(s.string()),
      secretArn: s.string(),
      crawlAttachments: s.optional(s.boolean()),
      useChangeLog: s.optional(s.boolean()),
      inclusionPatterns: s.optional(s.array(s.string())),
      exclusionPatterns: s.optional(s.array(s.string())),
      vpcConfiguration: s.optional(s.lazy(() => dataSourceVpcConfigurationSchema)),
      fieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
      documentTitleFieldName: s.optional(s.string()),
      disableLocalGroups: s.optional(s.boolean()),
      sslCertificateS3Path: s.optional(s.lazy(() => s3PathSchema)),
      authenticationType: s.optional(s.lazy(() => authenticationTypeSharePointConfigurationSchema)),
      proxyConfiguration: s.optional(s.lazy(() => proxyConfigurationSchema)),
      _keysMap: {
        sharePointVersion: "SharePointVersion",
        urls: "Urls",
        secretArn: "SecretArn",
        crawlAttachments: "CrawlAttachments",
        useChangeLog: "UseChangeLog",
        inclusionPatterns: "InclusionPatterns",
        exclusionPatterns: "ExclusionPatterns",
        vpcConfiguration: "VpcConfiguration",
        fieldMappings: "FieldMappings",
        documentTitleFieldName: "DocumentTitleFieldName",
        disableLocalGroups: "DisableLocalGroups",
        sslCertificateS3Path: "SslCertificateS3Path",
        authenticationType: "AuthenticationType",
        proxyConfiguration: "ProxyConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
