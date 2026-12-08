import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemberUser = {
  /** The identifier of the user you want to map to a group. */
  userId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberUserSchema: Schema<MemberUser> = s.object<MemberUser>(
  {
    userId: s.string(),
    _keysMap: {
      userId: "UserId",
    },
  },
  { additionalProperties: s.json() },
);
