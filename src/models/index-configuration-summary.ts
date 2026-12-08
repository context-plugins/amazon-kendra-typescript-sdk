import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  editionAwsKendraFrontendServiceOperationsApiSchema,
  type EditionAwsKendraFrontendServiceOperationsApi,
} from "./edition-aws-kendra-frontend-service-operations-api.js";
import {
  statusIndexConfigurationSummarySchema,
  type StatusIndexConfigurationSummary,
} from "./status-index-configuration-summary.js";

export type IndexConfigurationSummary = {
  /** The name of the index. */
  name?: string;
  /**
   * A identifier for the index. Use this to identify the index when you are using APIs such as
   * Query, DescribeIndex, UpdateIndex, and DeleteIndex.
   */
  id?: string;
  /** Indicates whether the index is a Enterprise Edition index or a Developer Edition index. */
  edition?: EditionAwsKendraFrontendServiceOperationsApi;
  /** The Unix timestamp when the index was created. */
  createdAt: Date;
  /** The Unix timestamp when the index was last updated. */
  updatedAt: Date;
  /** The current status of the index. When the status is ACTIVE, the index is ready to search. */
  status: StatusIndexConfigurationSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indexConfigurationSummarySchema: Schema<IndexConfigurationSummary> =
  s.object<IndexConfigurationSummary>(
    {
      name: s.optional(s.string()),
      id: s.optional(s.string()),
      edition: s.optional(s.lazy(() => editionAwsKendraFrontendServiceOperationsApiSchema)),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      status: statusIndexConfigurationSummarySchema,
      _keysMap: {
        name: "Name",
        id: "Id",
        edition: "Edition",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
