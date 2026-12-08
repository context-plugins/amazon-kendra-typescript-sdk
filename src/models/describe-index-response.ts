import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityUnitsConfigurationSchema,
  type CapacityUnitsConfiguration,
} from "./capacity-units-configuration.js";
import {
  documentMetadataConfigurationSchema,
  type DocumentMetadataConfiguration,
} from "./document-metadata-configuration.js";
import {
  editionDescribeIndexResponseSchema,
  type EditionDescribeIndexResponse,
} from "./edition-describe-index-response.js";
import { indexStatisticsSchema, type IndexStatistics } from "./index-statistics.js";
import {
  serverSideEncryptionConfigurationSchema,
  type ServerSideEncryptionConfiguration,
} from "./server-side-encryption-configuration.js";
import {
  statusAwsKendraFrontendServiceIndexesApiSchema,
  type StatusAwsKendraFrontendServiceIndexesApi,
} from "./status-aws-kendra-frontend-service-indexes-api.js";
import {
  userContextPolicyDescribeIndexResponseSchema,
  type UserContextPolicyDescribeIndexResponse,
} from "./user-context-policy-describe-index-response.js";
import {
  userGroupResolutionConfigurationSchema,
  type UserGroupResolutionConfiguration,
} from "./user-group-resolution-configuration.js";
import { userTokenConfigurationSchema, type UserTokenConfiguration } from "./user-token-configuration.js";

export type DescribeIndexResponse = {
  /** The name of the index. */
  name?: string;
  /** The identifier of the index. */
  id?: string;
  /**
   * The Amazon Kendra edition used for the index. You decide the edition when you create the index.
   */
  edition?: EditionDescribeIndexResponse;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that gives Amazon Kendra permission to write to
   * your Amazon CloudWatch logs.
   */
  roleArn?: string;
  serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  /**
   * The current status of the index. When the value is ACTIVE, the index is ready for use. If the
   * Status field value is FAILED, the ErrorMessage field contains a message that explains why.
   */
  status?: StatusAwsKendraFrontendServiceIndexesApi;
  /** The description for the index. */
  description?: string;
  /** The Unix timestamp when the index was created. */
  createdAt?: Date;
  /** The Unix timestamp when the index was last updated. */
  updatedAt?: Date;
  /**
   * Configuration information for document metadata or fields. Document metadata are fields or
   * attributes associated with your documents. For example, the company department name associated
   * with each document.
   */
  documentMetadataConfigurations?: DocumentMetadataConfiguration[];
  indexStatistics?: IndexStatistics;
  /**
   * When the Status field value is FAILED, the ErrorMessage field contains a message that explains
   * why.
   */
  errorMessage?: string;
  capacityUnits?: CapacityUnitsConfiguration;
  /** The user token configuration for the Amazon Kendra index. */
  userTokenConfigurations?: UserTokenConfiguration[];
  /** The user context policy for the Amazon Kendra index. */
  userContextPolicy?: UserContextPolicyDescribeIndexResponse;
  userGroupResolutionConfiguration?: UserGroupResolutionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIndexResponseSchema: Schema<DescribeIndexResponse> = s.object<DescribeIndexResponse>(
  {
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    edition: s.optional(s.lazy(() => editionDescribeIndexResponseSchema)),
    roleArn: s.optional(s.string()),
    serverSideEncryptionConfiguration: s.optional(s.lazy(() => serverSideEncryptionConfigurationSchema)),
    status: s.optional(s.lazy(() => statusAwsKendraFrontendServiceIndexesApiSchema)),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    documentMetadataConfigurations: s.optional(s.array(s.lazy(() => documentMetadataConfigurationSchema))),
    indexStatistics: s.optional(s.lazy(() => indexStatisticsSchema)),
    errorMessage: s.optional(s.string()),
    capacityUnits: s.optional(s.lazy(() => capacityUnitsConfigurationSchema)),
    userTokenConfigurations: s.optional(s.array(s.lazy(() => userTokenConfigurationSchema))),
    userContextPolicy: s.optional(s.lazy(() => userContextPolicyDescribeIndexResponseSchema)),
    userGroupResolutionConfiguration: s.optional(s.lazy(() => userGroupResolutionConfigurationSchema)),
    _keysMap: {
      name: "Name",
      id: "Id",
      edition: "Edition",
      roleArn: "RoleArn",
      serverSideEncryptionConfiguration: "ServerSideEncryptionConfiguration",
      status: "Status",
      description: "Description",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      documentMetadataConfigurations: "DocumentMetadataConfigurations",
      indexStatistics: "IndexStatistics",
      errorMessage: "ErrorMessage",
      capacityUnits: "CapacityUnits",
      userTokenConfigurations: "UserTokenConfigurations",
      userContextPolicy: "UserContextPolicy",
      userGroupResolutionConfiguration: "UserGroupResolutionConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
