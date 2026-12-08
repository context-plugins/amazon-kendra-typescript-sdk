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
import { tagSchema, type Tag } from "./tag.js";
import {
  typeAwsKendraFrontendServiceDataSourcesApiSchema,
  type TypeAwsKendraFrontendServiceDataSourcesApi,
} from "./type-aws-kendra-frontend-service-data-sources-api.js";

export type CreateDataSourceRequest = {
  /** A name for the data source connector. */
  name: string;
  /** The identifier of the index you want to use with the data source connector. */
  indexId: string;
  /** The type of data source repository. For example, SHAREPOINT. */
  type: TypeAwsKendraFrontendServiceDataSourcesApi;
  configuration?: DataSourceConfiguration;
  vpcConfiguration?: DataSourceVpcConfiguration;
  /** A description for the data source connector. */
  description?: string;
  /**
   * Sets the frequency for Amazon Kendra to check the documents in your data source repository and
   * update the index. If you don't set a schedule Amazon Kendra will not periodically update the
   * index. You can call the StartDataSourceSyncJob API to update the index. Specify a cron- format
   * schedule string or an empty string to indicate that the index is updated on demand. You can't
   * specify the Schedule parameter when the Type parameter is set to CUSTOM. If you do, you receive
   * a ValidationException exception.
   */
  schedule?: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM role with permission to access the data source and
   * required resources. For more information, see IAM access roles for Amazon Kendra.. You can't
   * specify the RoleArn parameter when the Type parameter is set to CUSTOM. If you do, you receive
   * a ValidationException exception. The RoleArn parameter is required for all other data sources.
   */
  roleArn?: string;
  /**
   * A list of key-value pairs that identify or categorize the data source connector. You can also
   * use tags to help control access to the data source connector. Tag keys and values can consist
   * of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - \@.
   */
  tags?: Tag[];
  /**
   * A token that you provide to identify the request to create a data source connector. Multiple
   * calls to the CreateDataSource API with the same client token will create only one data source
   * connector.
   */
  clientToken?: string;
  /**
   * The code for a language. This allows you to support a language for all documents when creating
   * the data source connector. English is supported by default. For more information on supported
   * languages, including their codes, see Adding documents in languages other than English.
   */
  languageCode?: string;
  customDocumentEnrichmentConfiguration?: CustomDocumentEnrichmentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataSourceRequestSchema: Schema<CreateDataSourceRequest> =
  s.object<CreateDataSourceRequest>(
    {
      name: s.string(),
      indexId: s.string(),
      type: typeAwsKendraFrontendServiceDataSourcesApiSchema,
      configuration: s.optional(s.lazy(() => dataSourceConfigurationSchema)),
      vpcConfiguration: s.optional(s.lazy(() => dataSourceVpcConfigurationSchema)),
      description: s.optional(s.string()),
      schedule: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      clientToken: s.optional(s.string()),
      languageCode: s.optional(s.string()),
      customDocumentEnrichmentConfiguration: s.optional(
        s.lazy(() => customDocumentEnrichmentConfigurationSchema),
      ),
      _keysMap: {
        name: "Name",
        indexId: "IndexId",
        type: "Type",
        configuration: "Configuration",
        vpcConfiguration: "VpcConfiguration",
        description: "Description",
        schedule: "Schedule",
        roleArn: "RoleArn",
        tags: "Tags",
        clientToken: "ClientToken",
        languageCode: "LanguageCode",
        customDocumentEnrichmentConfiguration: "CustomDocumentEnrichmentConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
