import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { editionSchema, type Edition } from "./edition.js";
import {
  serverSideEncryptionConfigurationSchema,
  type ServerSideEncryptionConfiguration,
} from "./server-side-encryption-configuration.js";
import { tagSchema, type Tag } from "./tag.js";
import { userContextPolicySchema, type UserContextPolicy } from "./user-context-policy.js";
import {
  userGroupResolutionConfigurationSchema,
  type UserGroupResolutionConfiguration,
} from "./user-group-resolution-configuration.js";
import { userTokenConfigurationSchema, type UserTokenConfiguration } from "./user-token-configuration.js";

export type CreateIndexRequest = {
  /** A name for the index. */
  name: string;
  /**
   * The Amazon Kendra edition to use for the index. Choose DEVELOPER_EDITION for indexes intended
   * for development, testing, or proof of concept. Use ENTERPRISE_EDITION for production. Use
   * GEN_AI_ENTERPRISE_EDITION for creating generative AI applications. Once you set the edition for
   * an index, it can't be changed. The Edition parameter is optional. If you don't supply a value,
   * the default is ENTERPRISE_EDITION. For more information on quota limits for Gen AI Enterprise
   * Edition, Enterprise Edition, and Developer Edition indices, see Quotas.
   */
  edition?: Edition;
  /**
   * The Amazon Resource Name (ARN) of an IAM role with permission to access your Amazon CloudWatch
   * logs and metrics. For more information, see IAM access roles for Amazon Kendra.
   */
  roleArn: string;
  serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  /** A description for the index. */
  description?: string;
  /**
   * A token that you provide to identify the request to create an index. Multiple calls to the
   * CreateIndex API with the same client token will create only one index.
   */
  clientToken?: string;
  /**
   * A list of key-value pairs that identify or categorize the index. You can also use tags to help
   * control access to the index. Tag keys and values can consist of Unicode letters, digits, white
   * space, and any of the following symbols: _ . : / = + - \@.
   */
  tags?: Tag[];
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
   * context policy, Amazon Kendra returns a ValidationException error. ATTRIBUTE_FILTER All indexed
   * content is searchable and displayable for all users. If you want to filter search results on
   * user context, you can use the attribute filters of _user_id and _group_ids or you can provide
   * user and group information in UserCon
   */
  userContextPolicy?: UserContextPolicy;
  userGroupResolutionConfiguration?: UserGroupResolutionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIndexRequestSchema: Schema<CreateIndexRequest> = s.object<CreateIndexRequest>(
  {
    name: s.string(),
    edition: s.optional(s.lazy(() => editionSchema)),
    roleArn: s.string(),
    serverSideEncryptionConfiguration: s.optional(s.lazy(() => serverSideEncryptionConfigurationSchema)),
    description: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    userTokenConfigurations: s.optional(s.array(s.lazy(() => userTokenConfigurationSchema))),
    userContextPolicy: s.optional(s.lazy(() => userContextPolicySchema)),
    userGroupResolutionConfiguration: s.optional(s.lazy(() => userGroupResolutionConfigurationSchema)),
    _keysMap: {
      name: "Name",
      edition: "Edition",
      roleArn: "RoleArn",
      serverSideEncryptionConfiguration: "ServerSideEncryptionConfiguration",
      description: "Description",
      clientToken: "ClientToken",
      tags: "Tags",
      userTokenConfigurations: "UserTokenConfigurations",
      userContextPolicy: "UserContextPolicy",
      userGroupResolutionConfiguration: "UserGroupResolutionConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
