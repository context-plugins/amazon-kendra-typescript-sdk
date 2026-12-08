import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alfrescoConfigurationSchema, type AlfrescoConfiguration } from "./alfresco-configuration.js";
import { boxConfigurationSchema, type BoxConfiguration } from "./box-configuration.js";
import { confluenceConfigurationSchema, type ConfluenceConfiguration } from "./confluence-configuration.js";
import { databaseConfigurationSchema, type DatabaseConfiguration } from "./database-configuration.js";
import { fsxConfigurationSchema, type FsxConfiguration } from "./fsx-configuration.js";
import { gitHubConfigurationSchema, type GitHubConfiguration } from "./git-hub-configuration.js";
import {
  googleDriveConfigurationSchema,
  type GoogleDriveConfiguration,
} from "./google-drive-configuration.js";
import { jiraConfigurationSchema, type JiraConfiguration } from "./jira-configuration.js";
import { oneDriveConfigurationSchema, type OneDriveConfiguration } from "./one-drive-configuration.js";
import { quipConfigurationSchema, type QuipConfiguration } from "./quip-configuration.js";
import {
  s3DataSourceConfigurationSchema,
  type S3DataSourceConfiguration,
} from "./s3-data-source-configuration.js";
import { salesforceConfigurationSchema, type SalesforceConfiguration } from "./salesforce-configuration.js";
import { serviceNowConfigurationSchema, type ServiceNowConfiguration } from "./service-now-configuration.js";
import { sharePointConfigurationSchema, type SharePointConfiguration } from "./share-point-configuration.js";
import { slackConfigurationSchema, type SlackConfiguration } from "./slack-configuration.js";
import { templateConfigurationSchema, type TemplateConfiguration } from "./template-configuration.js";
import { webCrawlerConfigurationSchema, type WebCrawlerConfiguration } from "./web-crawler-configuration.js";
import { workDocsConfigurationSchema, type WorkDocsConfiguration } from "./work-docs-configuration.js";

export type DataSourceConfiguration = {
  s3Configuration?: S3DataSourceConfiguration;
  sharePointConfiguration?: SharePointConfiguration;
  databaseConfiguration?: DatabaseConfiguration;
  salesforceConfiguration?: SalesforceConfiguration;
  oneDriveConfiguration?: OneDriveConfiguration;
  serviceNowConfiguration?: ServiceNowConfiguration;
  confluenceConfiguration?: ConfluenceConfiguration;
  googleDriveConfiguration?: GoogleDriveConfiguration;
  webCrawlerConfiguration?: WebCrawlerConfiguration;
  workDocsConfiguration?: WorkDocsConfiguration;
  fsxConfiguration?: FsxConfiguration;
  slackConfiguration?: SlackConfiguration;
  boxConfiguration?: BoxConfiguration;
  quipConfiguration?: QuipConfiguration;
  jiraConfiguration?: JiraConfiguration;
  gitHubConfiguration?: GitHubConfiguration;
  alfrescoConfiguration?: AlfrescoConfiguration;
  templateConfiguration?: TemplateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceConfigurationSchema: Schema<DataSourceConfiguration> =
  s.object<DataSourceConfiguration>(
    {
      s3Configuration: s.optional(s.lazy(() => s3DataSourceConfigurationSchema)),
      sharePointConfiguration: s.optional(s.lazy(() => sharePointConfigurationSchema)),
      databaseConfiguration: s.optional(s.lazy(() => databaseConfigurationSchema)),
      salesforceConfiguration: s.optional(s.lazy(() => salesforceConfigurationSchema)),
      oneDriveConfiguration: s.optional(s.lazy(() => oneDriveConfigurationSchema)),
      serviceNowConfiguration: s.optional(s.lazy(() => serviceNowConfigurationSchema)),
      confluenceConfiguration: s.optional(s.lazy(() => confluenceConfigurationSchema)),
      googleDriveConfiguration: s.optional(s.lazy(() => googleDriveConfigurationSchema)),
      webCrawlerConfiguration: s.optional(s.lazy(() => webCrawlerConfigurationSchema)),
      workDocsConfiguration: s.optional(s.lazy(() => workDocsConfigurationSchema)),
      fsxConfiguration: s.optional(s.lazy(() => fsxConfigurationSchema)),
      slackConfiguration: s.optional(s.lazy(() => slackConfigurationSchema)),
      boxConfiguration: s.optional(s.lazy(() => boxConfigurationSchema)),
      quipConfiguration: s.optional(s.lazy(() => quipConfigurationSchema)),
      jiraConfiguration: s.optional(s.lazy(() => jiraConfigurationSchema)),
      gitHubConfiguration: s.optional(s.lazy(() => gitHubConfigurationSchema)),
      alfrescoConfiguration: s.optional(s.lazy(() => alfrescoConfigurationSchema)),
      templateConfiguration: s.optional(s.lazy(() => templateConfigurationSchema)),
      _keysMap: {
        s3Configuration: "S3Configuration",
        sharePointConfiguration: "SharePointConfiguration",
        databaseConfiguration: "DatabaseConfiguration",
        salesforceConfiguration: "SalesforceConfiguration",
        oneDriveConfiguration: "OneDriveConfiguration",
        serviceNowConfiguration: "ServiceNowConfiguration",
        confluenceConfiguration: "ConfluenceConfiguration",
        googleDriveConfiguration: "GoogleDriveConfiguration",
        webCrawlerConfiguration: "WebCrawlerConfiguration",
        workDocsConfiguration: "WorkDocsConfiguration",
        fsxConfiguration: "FsxConfiguration",
        slackConfiguration: "SlackConfiguration",
        boxConfiguration: "BoxConfiguration",
        quipConfiguration: "QuipConfiguration",
        jiraConfiguration: "JiraConfiguration",
        gitHubConfiguration: "GitHubConfiguration",
        alfrescoConfiguration: "AlfrescoConfiguration",
        templateConfiguration: "TemplateConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
