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
  userContextPolicyUpdateIndexRequestSchema,
  type UserContextPolicyUpdateIndexRequest,
} from "./user-context-policy-update-index-request.js";
import {
  userGroupResolutionConfigurationSchema,
  type UserGroupResolutionConfiguration,
} from "./user-group-resolution-configuration.js";
import { userTokenConfigurationSchema, type UserTokenConfiguration } from "./user-token-configuration.js";

export type UpdateIndexRequest = {
  /** The identifier of the index you want to update. */
  id: string;
  /** A new name for the index. */
  name?: string;
  /**
   * An Identity and Access Management (IAM) role that gives Amazon Kendra permission to access
   * Amazon CloudWatch logs and metrics.
   */
  roleArn?: string;
  /** A new description for the index. */
  description?: string;
  /**
   * The document metadata configuration you want to update for the index. Document metadata are
   * fields or attributes associated with your documents. For example, the company department name
   * associated with each document.
   */
  documentMetadataConfigurationUpdates?: DocumentMetadataConfiguration[];
  capacityUnits?: CapacityUnitsConfiguration;
  /**
   * The user token configuration. If you're using an Amazon Kendra Gen AI Enterprise Edition index
   * and you try to use UserTokenConfigurations to configure user context policy, Amazon Kendra
   * returns a ValidationException error.
   */
  userTokenConfigurations?: UserTokenConfiguration[];
  /**
   * The user context policy. If you're using an Amazon Kendra Gen AI Enterprise Edition index, you
   * can only use ATTRIBUTE_FILTER to filter search results by user context. If you're using an
   * Amazon Kendra Gen AI Enterprise Edition index and you try to use USER_TOKEN to configure user
   * context policy, Amazon Kendra returns a ValidationException error.
   */
  userContextPolicy?: UserContextPolicyUpdateIndexRequest;
  userGroupResolutionConfiguration?: UserGroupResolutionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIndexRequestSchema: Schema<UpdateIndexRequest> = s.object<UpdateIndexRequest>(
  {
    id: s.string(),
    name: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    description: s.optional(s.string()),
    documentMetadataConfigurationUpdates: s.optional(
      s.array(s.lazy(() => documentMetadataConfigurationSchema)),
    ),
    capacityUnits: s.optional(s.lazy(() => capacityUnitsConfigurationSchema)),
    userTokenConfigurations: s.optional(s.array(s.lazy(() => userTokenConfigurationSchema))),
    userContextPolicy: s.optional(s.lazy(() => userContextPolicyUpdateIndexRequestSchema)),
    userGroupResolutionConfiguration: s.optional(s.lazy(() => userGroupResolutionConfigurationSchema)),
    _keysMap: {
      id: "Id",
      name: "Name",
      roleArn: "RoleArn",
      description: "Description",
      documentMetadataConfigurationUpdates: "DocumentMetadataConfigurationUpdates",
      capacityUnits: "CapacityUnits",
      userTokenConfigurations: "UserTokenConfigurations",
      userContextPolicy: "UserContextPolicy",
      userGroupResolutionConfiguration: "UserGroupResolutionConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
