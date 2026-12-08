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
import { issueSubEntityFilterSchema, type IssueSubEntityFilter } from "./issue-sub-entity-filter.js";

export type JiraConfiguration = {
  /** The URL of the Jira account. For example, company.atlassian.net. */
  jiraAccountUrl: string;
  /**
   * The Amazon Resource Name (ARN) of a secret in Secrets Manager contains the key-value pairs
   * required to connect to your Jira data source. The secret must contain a JSON structure with the
   * following keys: jiraId—The Jira user name or email. jiraCredentials—The Jira API token. For
   * more information, see Using a Jira data source.
   */
  secretArn: string;
  /**
   * TRUE to use the Jira change log to determine which documents require updating in the index.
   * Depending on the change log's size, it may take longer for Amazon Kendra to use the change log
   * than to scan all of your documents in Jira.
   */
  useChangeLog?: boolean;
  /**
   * Specify which projects to crawl in your Jira data source. You can specify one or more Jira
   * project IDs.
   */
  project?: string[];
  /**
   * Specify which issue types to crawl in your Jira data source. You can specify one or more of
   * these options to crawl.
   */
  issueType?: string[];
  /**
   * Specify which statuses to crawl in your Jira data source. You can specify one or more of these
   * options to crawl.
   */
  status?: string[];
  /**
   * Specify whether to crawl comments, attachments, and work logs. You can specify one or more of
   * these options.
   */
  issueSubEntityFilter?: IssueSubEntityFilter[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Jira
   * attachments to Amazon Kendra index field names. To create custom fields, use the UpdateIndex
   * API before you map to Jira fields. For more information, see Mapping data source fields. The
   * Jira data source field names must exist in your Jira custom metadata.
   */
  attachmentFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Jira
   * comments to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to Jira fields. For more information, see Mapping data source fields. The Jira
   * data source field names must exist in your Jira custom metadata.
   */
  commentFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Jira
   * issues to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to Jira fields. For more information, see Mapping data source fields. The Jira
   * data source field names must exist in your Jira custom metadata.
   */
  issueFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Jira
   * projects to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to Jira fields. For more information, see Mapping data source fields. The Jira
   * data source field names must exist in your Jira custom metadata.
   */
  projectFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of Jira work
   * logs to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to Jira fields. For more information, see Mapping data source fields. The Jira
   * data source field names must exist in your Jira custom metadata.
   */
  workLogFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of regular expression patterns to include certain file paths, file names, and file types
   * in your Jira data source. Files that match the patterns are included in the index. Files that
   * don't match the patterns are excluded from the index. If a file matches both an inclusion
   * pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't
   * included in the index.
   */
  inclusionPatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain file paths, file names, and file types
   * in your Jira data source. Files that match the patterns are excluded from the index. Files that
   * don’t match the patterns are included in the index. If a file matches both an inclusion pattern
   * and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in
   * the index.
   */
  exclusionPatterns?: string[];
  vpcConfiguration?: DataSourceVpcConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jiraConfigurationSchema: Schema<JiraConfiguration> = s.object<JiraConfiguration>(
  {
    jiraAccountUrl: s.string(),
    secretArn: s.string(),
    useChangeLog: s.optional(s.boolean()),
    project: s.optional(s.array(s.string())),
    issueType: s.optional(s.array(s.string())),
    status: s.optional(s.array(s.string())),
    issueSubEntityFilter: s.optional(s.array(s.lazy(() => issueSubEntityFilterSchema))),
    attachmentFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    commentFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    issueFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    projectFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    workLogFieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    inclusionPatterns: s.optional(s.array(s.string())),
    exclusionPatterns: s.optional(s.array(s.string())),
    vpcConfiguration: s.optional(s.lazy(() => dataSourceVpcConfigurationSchema)),
    _keysMap: {
      jiraAccountUrl: "JiraAccountUrl",
      secretArn: "SecretArn",
      useChangeLog: "UseChangeLog",
      project: "Project",
      issueType: "IssueType",
      status: "Status",
      issueSubEntityFilter: "IssueSubEntityFilter",
      attachmentFieldMappings: "AttachmentFieldMappings",
      commentFieldMappings: "CommentFieldMappings",
      issueFieldMappings: "IssueFieldMappings",
      projectFieldMappings: "ProjectFieldMappings",
      workLogFieldMappings: "WorkLogFieldMappings",
      inclusionPatterns: "InclusionPatterns",
      exclusionPatterns: "ExclusionPatterns",
      vpcConfiguration: "VpcConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
