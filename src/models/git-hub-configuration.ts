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
import {
  gitHubDocumentCrawlPropertiesSchema,
  type GitHubDocumentCrawlProperties,
} from "./git-hub-document-crawl-properties.js";
import { onPremiseConfigurationSchema, type OnPremiseConfiguration } from "./on-premise-configuration.js";
import { saaSConfigurationSchema, type SaaSConfiguration } from "./saa-sconfiguration.js";
import { typeGitHubConfigurationSchema, type TypeGitHubConfiguration } from "./type-git-hub-configuration.js";

export type GitHubConfiguration = {
  saaSConfiguration?: SaaSConfiguration;
  onPremiseConfiguration?: OnPremiseConfiguration;
  /**
   * The type of GitHub service you want to connect to—GitHub Enterprise Cloud (SaaS) or GitHub
   * Enterprise Server (on premises).
   */
  type?: TypeGitHubConfiguration;
  /**
   * The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs
   * required to connect to your GitHub. The secret must contain a JSON structure with the following
   * keys: personalToken—The access token created in GitHub. For more information on creating a
   * token in GitHub, see Using a GitHub data source.
   */
  secretArn: string;
  /**
   * TRUE to use the GitHub change log to determine which documents require updating in the index.
   * Depending on the GitHub change log's size, it may take longer for Amazon Kendra to use the
   * change log than to scan all of your documents in GitHub.
   */
  useChangeLog?: boolean;
  gitHubDocumentCrawlProperties?: GitHubDocumentCrawlProperties;
  /** A list of names of the specific repositories you want to index. */
  repositoryFilter?: string[];
  /**
   * A list of regular expression patterns to include certain folder names in your GitHub repository
   * or repositories. Folder names that match the patterns are included in the index. Folder names
   * that don't match the patterns are excluded from the index. If a folder matches both an
   * inclusion and exclusion pattern, the exclusion pattern takes precedence and the folder isn't
   * included in the index.
   */
  inclusionFolderNamePatterns?: string[];
  /**
   * A list of regular expression patterns to include certain file types in your GitHub repository
   * or repositories. File types that match the patterns are included in the index. File types that
   * don't match the patterns are excluded from the index. If a file matches both an inclusion and
   * exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the
   * index.
   */
  inclusionFileTypePatterns?: string[];
  /**
   * A list of regular expression patterns to include certain file names in your GitHub repository
   * or repositories. File names that match the patterns are included in the index. File names that
   * don't match the patterns are excluded from the index. If a file matches both an inclusion and
   * exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the
   * index.
   */
  inclusionFileNamePatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain folder names in your GitHub repository
   * or repositories. Folder names that match the patterns are excluded from the index. Folder names
   * that don't match the patterns are included in the index. If a folder matches both an exclusion
   * and inclusion pattern, the exclusion pattern takes precedence and the folder isn't included in
   * the index.
   */
  exclusionFolderNamePatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain file types in your GitHub repository
   * or repositories. File types that match the patterns are excluded from the index. File types
   * that don't match the patterns are included in the index. If a file matches both an exclusion
   * and inclusion pattern, the exclusion pattern takes precedence and the file isn't included in
   * the index.
   */
  exclusionFileTypePatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain file names in your GitHub repository
   * or repositories. File names that match the patterns are excluded from the index. File names
   * that don't match the patterns are included in the index. If a file matches both an exclusion
   * and inclusion pattern, the exclusion pattern takes precedence and the file isn't included in
   * the index.
   */
  exclusionFileNamePatterns?: string[];
  vpcConfiguration?: DataSourceVpcConfiguration;
  /**
   * A list of DataSourceToIndexFieldMapping objects that map GitHub repository attributes or field
   * names to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to GitHub fields. For more information, see Mapping data source fields. The
   * GitHub data source field names must exist in your GitHub custom metadata.
   */
  gitHubRepositoryConfigurationFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of GitHub
   * commits to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to GitHub fields. For more information, see Mapping data source fields. The
   * GitHub data source field names must exist in your GitHub custom metadata.
   */
  gitHubCommitConfigurationFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of GitHub
   * issues to Amazon Kendra index field names. To create custom fields, use the UpdateIndex API
   * before you map to GitHub fields. For more information, see Mapping data source fields. The
   * GitHub data source field names must exist in your GitHub custom metadata.
   */
  gitHubIssueDocumentConfigurationFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of GitHub
   * issue comments to Amazon Kendra index field names. To create custom fields, use the UpdateIndex
   * API before you map to GitHub fields. For more information, see Mapping data source fields. The
   * GitHub data source field names must exist in your GitHub custom metadata.
   */
  gitHubIssueCommentConfigurationFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of GitHub
   * issue attachments to Amazon Kendra index field names. To create custom fields, use the
   * UpdateIndex API before you map to GitHub fields. For more information, see Mapping data source
   * fields. The GitHub data source field names must exist in your GitHub custom metadata.
   */
  gitHubIssueAttachmentConfigurationFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of GitHub
   * pull request comments to Amazon Kendra index field names. To create custom fields, use the
   * UpdateIndex API before you map to GitHub fields. For more information, see Mapping data source
   * fields. The GitHub data source field names must exist in your GitHub custom metadata.
   */
  gitHubPullRequestCommentConfigurationFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of GitHub
   * pull requests to Amazon Kendra index field names. To create custom fields, use the UpdateIndex
   * API before you map to GitHub fields. For more information, see Mapping data source fields. The
   * GitHub data source field names must exist in your GitHub custom metadata.
   */
  gitHubPullRequestDocumentConfigurationFieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map attributes or field names of GitHub
   * pull request attachments to Amazon Kendra index field names. To create custom fields, use the
   * UpdateIndex API before you map to GitHub fields. For more information, see Mapping data source
   * fields. The GitHub data source field names must exist in your GitHub custom metadata.
   */
  gitHubPullRequestDocumentAttachmentConfigurationFieldMappings?: DataSourceToIndexFieldMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gitHubConfigurationSchema: Schema<GitHubConfiguration> = s.object<GitHubConfiguration>(
  {
    saaSConfiguration: s.optional(s.lazy(() => saaSConfigurationSchema)),
    onPremiseConfiguration: s.optional(s.lazy(() => onPremiseConfigurationSchema)),
    type: s.optional(s.lazy(() => typeGitHubConfigurationSchema)),
    secretArn: s.string(),
    useChangeLog: s.optional(s.boolean()),
    gitHubDocumentCrawlProperties: s.optional(s.lazy(() => gitHubDocumentCrawlPropertiesSchema)),
    repositoryFilter: s.optional(s.array(s.string())),
    inclusionFolderNamePatterns: s.optional(s.array(s.string())),
    inclusionFileTypePatterns: s.optional(s.array(s.string())),
    inclusionFileNamePatterns: s.optional(s.array(s.string())),
    exclusionFolderNamePatterns: s.optional(s.array(s.string())),
    exclusionFileTypePatterns: s.optional(s.array(s.string())),
    exclusionFileNamePatterns: s.optional(s.array(s.string())),
    vpcConfiguration: s.optional(s.lazy(() => dataSourceVpcConfigurationSchema)),
    gitHubRepositoryConfigurationFieldMappings: s.optional(
      s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema)),
    ),
    gitHubCommitConfigurationFieldMappings: s.optional(
      s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema)),
    ),
    gitHubIssueDocumentConfigurationFieldMappings: s.optional(
      s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema)),
    ),
    gitHubIssueCommentConfigurationFieldMappings: s.optional(
      s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema)),
    ),
    gitHubIssueAttachmentConfigurationFieldMappings: s.optional(
      s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema)),
    ),
    gitHubPullRequestCommentConfigurationFieldMappings: s.optional(
      s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema)),
    ),
    gitHubPullRequestDocumentConfigurationFieldMappings: s.optional(
      s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema)),
    ),
    gitHubPullRequestDocumentAttachmentConfigurationFieldMappings: s.optional(
      s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema)),
    ),
    _keysMap: {
      saaSConfiguration: "SaaSConfiguration",
      onPremiseConfiguration: "OnPremiseConfiguration",
      type: "Type",
      secretArn: "SecretArn",
      useChangeLog: "UseChangeLog",
      gitHubDocumentCrawlProperties: "GitHubDocumentCrawlProperties",
      repositoryFilter: "RepositoryFilter",
      inclusionFolderNamePatterns: "InclusionFolderNamePatterns",
      inclusionFileTypePatterns: "InclusionFileTypePatterns",
      inclusionFileNamePatterns: "InclusionFileNamePatterns",
      exclusionFolderNamePatterns: "ExclusionFolderNamePatterns",
      exclusionFileTypePatterns: "ExclusionFileTypePatterns",
      exclusionFileNamePatterns: "ExclusionFileNamePatterns",
      vpcConfiguration: "VpcConfiguration",
      gitHubRepositoryConfigurationFieldMappings: "GitHubRepositoryConfigurationFieldMappings",
      gitHubCommitConfigurationFieldMappings: "GitHubCommitConfigurationFieldMappings",
      gitHubIssueDocumentConfigurationFieldMappings: "GitHubIssueDocumentConfigurationFieldMappings",
      gitHubIssueCommentConfigurationFieldMappings: "GitHubIssueCommentConfigurationFieldMappings",
      gitHubIssueAttachmentConfigurationFieldMappings: "GitHubIssueAttachmentConfigurationFieldMappings",
      gitHubPullRequestCommentConfigurationFieldMappings:
        "GitHubPullRequestCommentConfigurationFieldMappings",
      gitHubPullRequestDocumentConfigurationFieldMappings:
        "GitHubPullRequestDocumentConfigurationFieldMappings",
      gitHubPullRequestDocumentAttachmentConfigurationFieldMappings:
        "GitHubPullRequestDocumentAttachmentConfigurationFieldMappings",
    },
  },
  { additionalProperties: s.json() },
);
