import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EntityDisplayData = {
  /** The name of the user. */
  userName?: string;
  /** The name of the group. */
  groupName?: string;
  /** The user name of the user. */
  identifiedUserName?: string;
  /** The first name of the user. */
  firstName?: string;
  /** The last name of the user. */
  lastName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityDisplayDataSchema: Schema<EntityDisplayData> = s.object<EntityDisplayData>(
  {
    userName: s.optional(s.string()),
    groupName: s.optional(s.string()),
    identifiedUserName: s.optional(s.string()),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    _keysMap: {
      userName: "UserName",
      groupName: "GroupName",
      identifiedUserName: "IdentifiedUserName",
      firstName: "FirstName",
      lastName: "LastName",
    },
  },
  { additionalProperties: s.json() },
);
