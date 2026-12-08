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
import { slackEntityListSchema, type SlackEntityList } from "./slack-entity-list.js";

export type SlackConfiguration = {
  /**
   * The identifier of the team in the Slack workspace. For example, T0123456789. You can find your
   * team ID in the URL of the main page of your Slack workspace. When you log in to Slack via a
   * browser, you are directed to the URL of the main page. For example,
   * https://app.slack.com/client/T0123456789/....
   */
  teamId: string;
  /**
   * The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs
   * required to connect to your Slack workspace team. The secret must contain a JSON structure with
   * the following keys: slackToken—The user or bot token created in Slack. For more information on
   * creating a token in Slack, see Authentication for a Slack data source.
   */
  secretArn: string;
  vpcConfiguration?: DataSourceVpcConfiguration;
  /**
   * Specify whether to index public channels, private channels, group messages, and direct
   * messages. You can specify one or more of these options.
   */
  slackEntityList: SlackEntityList[];
  /**
   * TRUE to use the Slack change log to determine which documents require updating in the index.
   * Depending on the Slack change log's size, it may take longer for Amazon Kendra to use the
   * change log than to scan all of your documents in Slack.
   */
  useChangeLog?: boolean;
  /** TRUE to index bot messages from your Slack workspace team. */
  crawlBotMessage?: boolean;
  /** TRUE to exclude archived messages to index from your Slack workspace team. */
  excludeArchived?: boolean;
  /**
   * The date to start crawling your data from your Slack workspace team. The date must follow this
   * format: yyyy-mm-dd.
   */
  sinceCrawlDate: string;
  /**
   * The number of hours for change log to look back from when you last synchronized your data. You
   * can look back up to 7 days or 168 hours. Change log updates your index only if new content was
   * added since you last synced your data. Updated or deleted content from before you last synced
   * does not get updated in your index. To capture updated or deleted content before you last
   * synced, set the LookBackPeriod to the number of hours you want change log to look back.
   */
  lookBackPeriod?: number;
  /**
   * The list of private channel names from your Slack workspace team. You use this if you want to
   * index specific private channels, not all private channels. You can also use regular expression
   * patterns to filter private channels.
   */
  privateChannelFilter?: string[];
  /**
   * The list of public channel names to index from your Slack workspace team. You use this if you
   * want to index specific public channels, not all public channels. You can also use regular
   * expression patterns to filter public channels.
   */
  publicChannelFilter?: string[];
  /**
   * A list of regular expression patterns to include certain attached files in your Slack workspace
   * team. Files that match the patterns are included in the index. Files that don't match the
   * patterns are excluded from the index. If a file matches both an inclusion and exclusion
   * pattern, the exclusion pattern takes precedence and the file isn't included in the index.
   */
  inclusionPatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain attached files in your Slack workspace
   * team. Files that match the patterns are excluded from the index. Files that don’t match the
   * patterns are included in the index. If a file matches both an inclusion and exclusion pattern,
   * the exclusion pattern takes precedence and the file isn't included in the index.
   */
  exclusionPatterns?: string[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map Slack data source attributes or field
   * names to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to Slack fields. For more information, see Mapping data source fields. The Slack
   * data source field names must exist in your Slack custom metadata.
   */
  fieldMappings?: DataSourceToIndexFieldMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slackConfigurationSchema: Schema<SlackConfiguration> = s.object<SlackConfiguration>(
  {
    teamId: s.string(),
    secretArn: s.string(),
    vpcConfiguration: s.optional(s.lazy(() => dataSourceVpcConfigurationSchema)),
    slackEntityList: s.array(s.lazy(() => slackEntityListSchema)),
    useChangeLog: s.optional(s.boolean()),
    crawlBotMessage: s.optional(s.boolean()),
    excludeArchived: s.optional(s.boolean()),
    sinceCrawlDate: s.string(),
    lookBackPeriod: s.optional(s.int()),
    privateChannelFilter: s.optional(s.array(s.string())),
    publicChannelFilter: s.optional(s.array(s.string())),
    inclusionPatterns: s.optional(s.array(s.string())),
    exclusionPatterns: s.optional(s.array(s.string())),
    fieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    _keysMap: {
      teamId: "TeamId",
      secretArn: "SecretArn",
      vpcConfiguration: "VpcConfiguration",
      slackEntityList: "SlackEntityList",
      useChangeLog: "UseChangeLog",
      crawlBotMessage: "CrawlBotMessage",
      excludeArchived: "ExcludeArchived",
      sinceCrawlDate: "SinceCrawlDate",
      lookBackPeriod: "LookBackPeriod",
      privateChannelFilter: "PrivateChannelFilter",
      publicChannelFilter: "PublicChannelFilter",
      inclusionPatterns: "InclusionPatterns",
      exclusionPatterns: "ExclusionPatterns",
      fieldMappings: "FieldMappings",
    },
  },
  { additionalProperties: s.json() },
);
