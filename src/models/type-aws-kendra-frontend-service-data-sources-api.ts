import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of data source repository. For example, SHAREPOINT. */
export const TypeAwsKendraFrontendServiceDataSourcesApi = {
  S3: "S3",
  Sharepoint: "SHAREPOINT",
  Database: "DATABASE",
  Salesforce: "SALESFORCE",
  Onedrive: "ONEDRIVE",
  Servicenow: "SERVICENOW",
  Custom: "CUSTOM",
  Confluence: "CONFLUENCE",
  Googledrive: "GOOGLEDRIVE",
  Webcrawler: "WEBCRAWLER",
  Workdocs: "WORKDOCS",
  Fsx: "FSX",
  Slack: "SLACK",
  Box: "BOX",
  Quip: "QUIP",
  Jira: "JIRA",
  Github: "GITHUB",
  Alfresco: "ALFRESCO",
  Template: "TEMPLATE",
} as const;
export type TypeAwsKendraFrontendServiceDataSourcesApi =
  | (typeof TypeAwsKendraFrontendServiceDataSourcesApi)[keyof typeof TypeAwsKendraFrontendServiceDataSourcesApi]
  | (string & {});

export const typeAwsKendraFrontendServiceDataSourcesApiSchema: EnumSchema<TypeAwsKendraFrontendServiceDataSourcesApi> =
  s.enumOf<TypeAwsKendraFrontendServiceDataSourcesApi>(TypeAwsKendraFrontendServiceDataSourcesApi);
