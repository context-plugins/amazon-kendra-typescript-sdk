import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupSummary = {
  /** The identifier of the group you want group summary information on. */
  groupId?: string;
  /** The timestamp identifier used for the latest PUT or DELETE action. */
  orderingId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupSummarySchema: Schema<GroupSummary> = s.object<GroupSummary>(
  {
    groupId: s.optional(s.string()),
    orderingId: s.optional(s.int()),
    _keysMap: {
      groupId: "GroupId",
      orderingId: "OrderingId",
    },
  },
  { additionalProperties: s.json() },
);
