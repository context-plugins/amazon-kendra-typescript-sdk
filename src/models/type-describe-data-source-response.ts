import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the data source. For example, SHAREPOINT. */
export const TypeDescribeDataSourceResponse = {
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
export type TypeDescribeDataSourceResponse =
  | (typeof TypeDescribeDataSourceResponse)[keyof typeof TypeDescribeDataSourceResponse]
  | (string & {});

export const typeDescribeDataSourceResponseSchema: EnumSchema<TypeDescribeDataSourceResponse> =
  s.enumOf<TypeDescribeDataSourceResponse>(TypeDescribeDataSourceResponse);
