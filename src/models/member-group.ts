import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemberGroup = {
  /** The identifier of the sub group you want to map to a group. */
  groupId: string;
  /** The identifier of the data source for the sub group you want to map to a group. */
  dataSourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberGroupSchema: Schema<MemberGroup> = s.object<MemberGroup>(
  {
    groupId: s.string(),
    dataSourceId: s.optional(s.string()),
    _keysMap: {
      groupId: "GroupId",
      dataSourceId: "DataSourceId",
    },
  },
  { additionalProperties: s.json() },
);
