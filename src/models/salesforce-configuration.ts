import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  salesforceChatterFeedConfigurationSchema,
  type SalesforceChatterFeedConfiguration,
} from "./salesforce-chatter-feed-configuration.js";
import {
  salesforceKnowledgeArticleConfigurationSchema,
  type SalesforceKnowledgeArticleConfiguration,
} from "./salesforce-knowledge-article-configuration.js";
import {
  salesforceStandardObjectAttachmentConfigurationSchema,
  type SalesforceStandardObjectAttachmentConfiguration,
} from "./salesforce-standard-object-attachment-configuration.js";
import {
  salesforceStandardObjectConfigurationSchema,
  type SalesforceStandardObjectConfiguration,
} from "./salesforce-standard-object-configuration.js";

export type SalesforceConfiguration = {
  /** The instance URL for the Salesforce site that you want to index. */
  serverUrl: string;
  /**
   * The Amazon Resource Name (ARN) of an Secrets Managersecret that contains the key/value pairs
   * required to connect to your Salesforce instance. The secret must contain a JSON structure with
   * the following keys: authenticationUrl - The OAUTH endpoint that Amazon Kendra connects to get
   * an OAUTH token. consumerKey - The application public key generated when you created your
   * Salesforce application. consumerSecret - The application private key generated when you created
   * your Salesforce application. password - The password associated with the user logging in to the
   * Salesforce instance. securityToken -
   */
  secretArn: string;
  /** Configuration of the Salesforce standard objects that Amazon Kendra indexes. */
  standardObjectConfigurations?: SalesforceStandardObjectConfiguration[];
  knowledgeArticleConfiguration?: SalesforceKnowledgeArticleConfiguration;
  chatterFeedConfiguration?: SalesforceChatterFeedConfiguration;
  /** Indicates whether Amazon Kendra should index attachments to Salesforce objects. */
  crawlAttachments?: boolean;
  standardObjectAttachmentConfiguration?: SalesforceStandardObjectAttachmentConfiguration;
  /**
   * A list of regular expression patterns to include certain documents in your Salesforce.
   * Documents that match the patterns are included in the index. Documents that don't match the
   * patterns are excluded from the index. If a document matches both an inclusion and exclusion
   * pattern, the exclusion pattern takes precedence and the document isn't included in the index.
   * The pattern is applied to the name of the attached file.
   */
  includeAttachmentFilePatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain documents in your Salesforce.
   * Documents that match the patterns are excluded from the index. Documents that don't match the
   * patterns are included in the index. If a document matches both an inclusion and exclusion
   * pattern, the exclusion pattern takes precedence and the document isn't included in the index.
   * The pattern is applied to the name of the attached file.
   */
  excludeAttachmentFilePatterns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceConfigurationSchema: Schema<SalesforceConfiguration> =
  s.object<SalesforceConfiguration>(
    {
      serverUrl: s.string(),
      secretArn: s.string(),
      standardObjectConfigurations: s.optional(
        s.array(s.lazy(() => salesforceStandardObjectConfigurationSchema)),
      ),
      knowledgeArticleConfiguration: s.optional(s.lazy(() => salesforceKnowledgeArticleConfigurationSchema)),
      chatterFeedConfiguration: s.optional(s.lazy(() => salesforceChatterFeedConfigurationSchema)),
      crawlAttachments: s.optional(s.boolean()),
      standardObjectAttachmentConfiguration: s.optional(
        s.lazy(() => salesforceStandardObjectAttachmentConfigurationSchema),
      ),
      includeAttachmentFilePatterns: s.optional(s.array(s.string())),
      excludeAttachmentFilePatterns: s.optional(s.array(s.string())),
      _keysMap: {
        serverUrl: "ServerUrl",
        secretArn: "SecretArn",
        standardObjectConfigurations: "StandardObjectConfigurations",
        knowledgeArticleConfiguration: "KnowledgeArticleConfiguration",
        chatterFeedConfiguration: "ChatterFeedConfiguration",
        crawlAttachments: "CrawlAttachments",
        standardObjectAttachmentConfiguration: "StandardObjectAttachmentConfiguration",
        includeAttachmentFilePatterns: "IncludeAttachmentFilePatterns",
        excludeAttachmentFilePatterns: "ExcludeAttachmentFilePatterns",
      },
    },
    { additionalProperties: s.json() },
  );
