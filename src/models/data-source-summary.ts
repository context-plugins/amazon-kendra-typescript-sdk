import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsKendraFrontendServiceDataSourcesApiSchema,
  type StatusAwsKendraFrontendServiceDataSourcesApi,
} from "./status-aws-kendra-frontend-service-data-sources-api.js";
import { typeDataSourceSummarySchema, type TypeDataSourceSummary } from "./type-data-source-summary.js";

export type DataSourceSummary = {
  /** The name of the data source. */
  name?: string;
  /** The identifier for the data source. */
  id?: string;
  /** The type of the data source. */
  type?: TypeDataSourceSummary;
  /** The Unix timestamp when the data source connector was created. */
  createdAt?: Date;
  /** The Unix timestamp when the data source connector was last updated. */
  updatedAt?: Date;
  /** The status of the data source. When the status is ACTIVE the data source is ready to use. */
  status?: StatusAwsKendraFrontendServiceDataSourcesApi;
  /**
   * The code for a language. This shows a supported language for all documents in the data source.
   * English is supported by default. For more information on supported languages, including their
   * codes, see Adding documents in languages other than English.
   */
  languageCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceSummarySchema: Schema<DataSourceSummary> = s.object<DataSourceSummary>(
  {
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeDataSourceSummarySchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusAwsKendraFrontendServiceDataSourcesApiSchema)),
    languageCode: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      id: "Id",
      type: "Type",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      status: "Status",
      languageCode: "LanguageCode",
    },
  },
  { additionalProperties: s.json() },
);
