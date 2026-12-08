import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupMembersSchema, type GroupMembers } from "./group-members.js";

export type PutPrincipalMappingRequest = {
  /** The identifier of the index you want to map users to their groups. */
  indexId: string;
  /**
   * The identifier of the data source you want to map users to their groups. This is useful if a
   * group is tied to multiple data sources, but you only want the group to access documents of a
   * certain data source. For example, the groups "Research", "Engineering", and "Sales and
   * Marketing" are all tied to the company's documents stored in the data sources Confluence and
   * Salesforce. However, "Sales and Marketing" team only needs access to customer-related documents
   * stored in Salesforce.
   */
  dataSourceId?: string;
  /** The identifier of the group you want to map its users to. */
  groupId: string;
  groupMembers: GroupMembers;
  /**
   * The timestamp identifier you specify to ensure Amazon Kendra doesn't override the latest PUT
   * action with previous actions. The highest number ID, which is the ordering ID, is the latest
   * action you want to process and apply on top of other actions with lower number IDs. This
   * prevents previous actions with lower number IDs from possibly overriding the latest action. The
   * ordering ID can be the Unix time of the last update you made to a group members list. You would
   * then provide this list when calling PutPrincipalMapping. This ensures your PUT action for that
   * updated group with the latest members
   */
  orderingId?: number;
  /**
   * The Amazon Resource Name (ARN) of an IAM role that has access to the S3 file that contains your
   * list of users that belong to a group. For more information, see IAM roles for Amazon Kendra.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putPrincipalMappingRequestSchema: Schema<PutPrincipalMappingRequest> =
  s.object<PutPrincipalMappingRequest>(
    {
      indexId: s.string(),
      dataSourceId: s.optional(s.string()),
      groupId: s.string(),
      groupMembers: groupMembersSchema,
      orderingId: s.optional(s.int()),
      roleArn: s.optional(s.string()),
      _keysMap: {
        indexId: "IndexId",
        dataSourceId: "DataSourceId",
        groupId: "GroupId",
        groupMembers: "GroupMembers",
        orderingId: "OrderingId",
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
