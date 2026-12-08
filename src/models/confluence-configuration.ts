import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationTypeSchema, type AuthenticationType } from "./authentication-type.js";
import {
  confluenceAttachmentConfigurationSchema,
  type ConfluenceAttachmentConfiguration,
} from "./confluence-attachment-configuration.js";
import {
  confluenceBlogConfigurationSchema,
  type ConfluenceBlogConfiguration,
} from "./confluence-blog-configuration.js";
import {
  confluencePageConfigurationSchema,
  type ConfluencePageConfiguration,
} from "./confluence-page-configuration.js";
import {
  confluenceSpaceConfigurationSchema,
  type ConfluenceSpaceConfiguration,
} from "./confluence-space-configuration.js";
import {
  dataSourceVpcConfigurationSchema,
  type DataSourceVpcConfiguration,
} from "./data-source-vpc-configuration.js";
import { proxyConfigurationSchema, type ProxyConfiguration } from "./proxy-configuration.js";
import { versionSchema, type Version } from "./version.js";

export type ConfluenceConfiguration = {
  /**
   * The URL of your Confluence instance. Use the full URL of the server. For example,
   * https://server.example.com:port/. You can also use an IP address, for example,
   * https://192.168.1.113/.
   */
  serverUrl: string;
  /**
   * The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the user name and
   * password required to connect to the Confluence instance. If you use Confluence Cloud, you use a
   * generated API token as the password. You can also provide authentication credentials in the
   * form of a personal access token. For more information, see Using a Confluence data source.
   */
  secretArn: string;
  /** The version or the type of Confluence installation to connect to. */
  version: Version;
  spaceConfiguration?: ConfluenceSpaceConfiguration;
  pageConfiguration?: ConfluencePageConfiguration;
  blogConfiguration?: ConfluenceBlogConfiguration;
  attachmentConfiguration?: ConfluenceAttachmentConfiguration;
  vpcConfiguration?: DataSourceVpcConfiguration;
  /**
   * A list of regular expression patterns to include certain blog posts, pages, spaces, or
   * attachments in your Confluence. Content that matches the patterns are included in the index.
   * Content that doesn't match the patterns is excluded from the index. If content matches both an
   * inclusion and exclusion pattern, the exclusion pattern takes precedence and the content isn't
   * included in the index.
   */
  inclusionPatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain blog posts, pages, spaces, or
   * attachments in your Confluence. Content that matches the patterns are excluded from the index.
   * Content that doesn't match the patterns is included in the index. If content matches both an
   * inclusion and exclusion pattern, the exclusion pattern takes precedence and the content isn't
   * included in the index.
   */
  exclusionPatterns?: string[];
  proxyConfiguration?: ProxyConfiguration;
  /**
   * Whether you want to connect to Confluence using basic authentication of user name and password,
   * or a personal access token. You can use a personal access token for Confluence Server.
   */
  authenticationType?: AuthenticationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confluenceConfigurationSchema: Schema<ConfluenceConfiguration> =
  s.object<ConfluenceConfiguration>(
    {
      serverUrl: s.string(),
      secretArn: s.string(),
      version: versionSchema,
      spaceConfiguration: s.optional(s.lazy(() => confluenceSpaceConfigurationSchema)),
      pageConfiguration: s.optional(s.lazy(() => confluencePageConfigurationSchema)),
      blogConfiguration: s.optional(s.lazy(() => confluenceBlogConfigurationSchema)),
      attachmentConfiguration: s.optional(s.lazy(() => confluenceAttachmentConfigurationSchema)),
      vpcConfiguration: s.optional(s.lazy(() => dataSourceVpcConfigurationSchema)),
      inclusionPatterns: s.optional(s.array(s.string())),
      exclusionPatterns: s.optional(s.array(s.string())),
      proxyConfiguration: s.optional(s.lazy(() => proxyConfigurationSchema)),
      authenticationType: s.optional(s.lazy(() => authenticationTypeSchema)),
      _keysMap: {
        serverUrl: "ServerUrl",
        secretArn: "SecretArn",
        version: "Version",
        spaceConfiguration: "SpaceConfiguration",
        pageConfiguration: "PageConfiguration",
        blogConfiguration: "BlogConfiguration",
        attachmentConfiguration: "AttachmentConfiguration",
        vpcConfiguration: "VpcConfiguration",
        inclusionPatterns: "InclusionPatterns",
        exclusionPatterns: "ExclusionPatterns",
        proxyConfiguration: "ProxyConfiguration",
        authenticationType: "AuthenticationType",
      },
    },
    { additionalProperties: s.json() },
  );
