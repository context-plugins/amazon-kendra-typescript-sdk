import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePrincipalMappingRequest = {
  /** The identifier of the index you want to delete a group from. */
  indexId: string;
  /**
   * The identifier of the data source you want to delete a group from. A group can be tied to
   * multiple data sources. You can delete a group from accessing documents in a certain data
   * source. For example, the groups "Research", "Engineering", and "Sales and Marketing" are all
   * tied to the company's documents stored in the data sources Confluence and Salesforce. You want
   * to delete "Research" and "Engineering" groups from Salesforce, so that these groups cannot
   * access customer-related documents stored in Salesforce. Only "Sales and Marketing" should
   * access documents in the Salesforce data source.
   */
  dataSourceId?: string;
  /** The identifier of the group you want to delete. */
  groupId: string;
  /**
   * The timestamp identifier you specify to ensure Amazon Kendra does not override the latest
   * DELETE action with previous actions. The highest number ID, which is the ordering ID, is the
   * latest action you want to process and apply on top of other actions with lower number IDs. This
   * prevents previous actions with lower number IDs from possibly overriding the latest action. The
   * ordering ID can be the Unix time of the last update you made to a group members list. You would
   * then provide this list when calling PutPrincipalMapping. This ensures your DELETE action for
   * that updated group with the latest m
   */
  orderingId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePrincipalMappingRequestSchema: Schema<DeletePrincipalMappingRequest> =
  s.object<DeletePrincipalMappingRequest>(
    {
      indexId: s.string(),
      dataSourceId: s.optional(s.string()),
      groupId: s.string(),
      orderingId: s.optional(s.int()),
      _keysMap: {
        indexId: "IndexId",
        dataSourceId: "DataSourceId",
        groupId: "GroupId",
        orderingId: "OrderingId",
      },
    },
    { additionalProperties: s.json() },
  );
