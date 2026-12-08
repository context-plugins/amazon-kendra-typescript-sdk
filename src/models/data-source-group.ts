import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataSourceGroup = {
  /**
   * The identifier of the group you want to add to your list of groups. This is for filtering
   * search results based on the groups' access to documents.
   */
  groupId: string;
  /**
   * The identifier of the data source group you want to add to your list of data source groups.
   * This is for filtering search results based on the groups' access to documents in that data
   * source.
   */
  dataSourceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceGroupSchema: Schema<DataSourceGroup> = s.object<DataSourceGroup>(
  {
    groupId: s.string(),
    dataSourceId: s.string(),
    _keysMap: {
      groupId: "GroupId",
      dataSourceId: "DataSourceId",
    },
  },
  { additionalProperties: s.json() },
);
