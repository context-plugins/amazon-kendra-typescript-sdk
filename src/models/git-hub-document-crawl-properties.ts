import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GitHubDocumentCrawlProperties = {
  /** TRUE to index all files with a repository. */
  crawlRepositoryDocuments?: boolean;
  /** TRUE to index all issues within a repository. */
  crawlIssue?: boolean;
  /** TRUE to index all comments on issues. */
  crawlIssueComment?: boolean;
  /** TRUE to include all comment attachments for issues. */
  crawlIssueCommentAttachment?: boolean;
  /** TRUE to index all pull requests within a repository. */
  crawlPullRequest?: boolean;
  /** TRUE to index all comments on pull requests. */
  crawlPullRequestComment?: boolean;
  /** TRUE to include all comment attachments for pull requests. */
  crawlPullRequestCommentAttachment?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gitHubDocumentCrawlPropertiesSchema: Schema<GitHubDocumentCrawlProperties> =
  s.object<GitHubDocumentCrawlProperties>(
    {
      crawlRepositoryDocuments: s.optional(s.boolean()),
      crawlIssue: s.optional(s.boolean()),
      crawlIssueComment: s.optional(s.boolean()),
      crawlIssueCommentAttachment: s.optional(s.boolean()),
      crawlPullRequest: s.optional(s.boolean()),
      crawlPullRequestComment: s.optional(s.boolean()),
      crawlPullRequestCommentAttachment: s.optional(s.boolean()),
      _keysMap: {
        crawlRepositoryDocuments: "CrawlRepositoryDocuments",
        crawlIssue: "CrawlIssue",
        crawlIssueComment: "CrawlIssueComment",
        crawlIssueCommentAttachment: "CrawlIssueCommentAttachment",
        crawlPullRequest: "CrawlPullRequest",
        crawlPullRequestComment: "CrawlPullRequestComment",
        crawlPullRequestCommentAttachment: "CrawlPullRequestCommentAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
