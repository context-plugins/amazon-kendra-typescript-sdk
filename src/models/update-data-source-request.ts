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

export type UpdateDataSourceRequest = {
  /** The identifier of the data source connector you want to update. */
  id: string;
  /** A new name for the data source connector. */
  name?: string;
  /** The identifier of the index used with the data source connector. */
  indexId: string;
  configuration?: DataSourceConfiguration;
  vpcConfiguration?: DataSourceVpcConfiguration;
  /** A new description for the data source connector. */
  description?: string;
  /** The sync schedule you want to update for the data source connector. */
  schedule?: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM role with permission to access the data source and
   * required resources. For more information, see IAM roles for Amazon Kendra.
   */
  roleArn?: string;
  /**
   * The code for a language you want to update for the data source connector. This allows you to
   * support a language for all documents when updating the data source. English is supported by
   * default. For more information on supported languages, including their codes, see Adding
   * documents in languages other than English.
   */
  languageCode?: string;
  customDocumentEnrichmentConfiguration?: CustomDocumentEnrichmentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDataSourceRequestSchema: Schema<UpdateDataSourceRequest> =
  s.object<UpdateDataSourceRequest>(
    {
      id: s.string(),
      name: s.optional(s.string()),
      indexId: s.string(),
      configuration: s.optional(s.lazy(() => dataSourceConfigurationSchema)),
      vpcConfiguration: s.optional(s.lazy(() => dataSourceVpcConfigurationSchema)),
      description: s.optional(s.string()),
      schedule: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      languageCode: s.optional(s.string()),
      customDocumentEnrichmentConfiguration: s.optional(
        s.lazy(() => customDocumentEnrichmentConfigurationSchema),
      ),
      _keysMap: {
        id: "Id",
        name: "Name",
        indexId: "IndexId",
        configuration: "Configuration",
        vpcConfiguration: "VpcConfiguration",
        description: "Description",
        schedule: "Schedule",
        roleArn: "RoleArn",
        languageCode: "LanguageCode",
        customDocumentEnrichmentConfiguration: "CustomDocumentEnrichmentConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
