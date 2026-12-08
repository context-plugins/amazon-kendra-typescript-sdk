import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customDocumentEnrichmentConfigurationSchema,
  type CustomDocumentEnrichmentConfiguration,
} from "./custom-document-enrichment-configuration.js";
import { dataSourceConfigurationSchema, type DataSourceConfiguration } from "./data-source-configuration.js";
import {
  dataSourceVpcConfigurationSchema,
  type DataSourceVpcConfiguration,
} from "./data-source-vpc-configuration.js";
import {
  statusDescribeDataSourceResponseSchema,
  type StatusDescribeDataSourceResponse,
} from "./status-describe-data-source-response.js";
import {
  typeDescribeDataSourceResponseSchema,
  type TypeDescribeDataSourceResponse,
} from "./type-describe-data-source-response.js";

export type DescribeDataSourceResponse = {
  /** The identifier of the data source connector. */
  id?: string;
  /** The identifier of the index used with the data source connector. */
  indexId?: string;
  /** The name for the data source connector. */
  name?: string;
  /** The type of the data source. For example, SHAREPOINT. */
  type?: TypeDescribeDataSourceResponse;
  configuration?: DataSourceConfiguration;
  vpcConfiguration?: DataSourceVpcConfiguration;
  /** The Unix timestamp when the data source connector was created. */
  createdAt?: Date;
  /** The Unix timestamp when the data source connector was last updated. */
  updatedAt?: Date;
  /** The description for the data source connector. */
  description?: string;
  /**
   * The current status of the data source connector. When the status is ACTIVE the data source is
   * ready to use. When the status is FAILED, the ErrorMessage field contains the reason that the
   * data source failed.
   */
  status?: StatusDescribeDataSourceResponse;
  /** The schedule for Amazon Kendra to update the index. */
  schedule?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role with permission to access the data source and
   * required resources.
   */
  roleArn?: string;
  /**
   * When the Status field value is FAILED, the ErrorMessage field contains a description of the
   * error that caused the data source to fail.
   */
  errorMessage?: string;
  /**
   * The code for a language. This shows a supported language for all documents in the data source.
   * English is supported by default. For more information on supported languages, including their
   * codes, see Adding documents in languages other than English.
   */
  languageCode?: string;
  customDocumentEnrichmentConfiguration?: CustomDocumentEnrichmentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDataSourceResponseSchema: Schema<DescribeDataSourceResponse> =
  s.object<DescribeDataSourceResponse>(
    {
      id: s.optional(s.string()),
      indexId: s.optional(s.string()),
      name: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeDescribeDataSourceResponseSchema)),
      configuration: s.optional(s.lazy(() => dataSourceConfigurationSchema)),
      vpcConfiguration: s.optional(s.lazy(() => dataSourceVpcConfigurationSchema)),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusDescribeDataSourceResponseSchema)),
      schedule: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      languageCode: s.optional(s.string()),
      customDocumentEnrichmentConfiguration: s.optional(
        s.lazy(() => customDocumentEnrichmentConfigurationSchema),
      ),
      _keysMap: {
        id: "Id",
        indexId: "IndexId",
        name: "Name",
        type: "Type",
        configuration: "Configuration",
        vpcConfiguration: "VpcConfiguration",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        description: "Description",
        status: "Status",
        schedule: "Schedule",
        roleArn: "RoleArn",
        errorMessage: "ErrorMessage",
        languageCode: "LanguageCode",
        customDocumentEnrichmentConfiguration: "CustomDocumentEnrichmentConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
