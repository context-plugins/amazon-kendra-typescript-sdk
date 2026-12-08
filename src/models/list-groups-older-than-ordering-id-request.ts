import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListGroupsOlderThanOrderingIdRequest = {
  /**
   * The identifier of the index for getting a list of groups mapped to users before a given
   * ordering or timestamp identifier.
   */
  indexId: string;
  /**
   * The identifier of the data source for getting a list of groups mapped to users before a given
   * ordering timestamp identifier.
   */
  dataSourceId?: string;
  /**
   * The timestamp identifier used for the latest PUT or DELETE action for mapping users to their
   * groups.
   */
  orderingId: number;
  /**
   * If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra
   * returns a pagination token in the response. You can use this pagination token to retrieve the
   * next set of groups that are mapped to users before a given ordering or timestamp identifier.
   */
  nextToken?: string;
  /**
   * The maximum number of returned groups that are mapped to users before a given ordering or
   * timestamp identifier.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupsOlderThanOrderingIdRequestSchema: Schema<ListGroupsOlderThanOrderingIdRequest> =
  s.object<ListGroupsOlderThanOrderingIdRequest>(
    {
      indexId: s.string(),
      dataSourceId: s.optional(s.string()),
      orderingId: s.int(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        indexId: "IndexId",
        dataSourceId: "DataSourceId",
        orderingId: "OrderingId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
