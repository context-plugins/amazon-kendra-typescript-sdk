import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberGroupSchema, type MemberGroup } from "./member-group.js";
import { memberUserSchema, type MemberUser } from "./member-user.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";

export type GroupMembers = {
  /**
   * A list of users that belong to a group. This can also include sub groups. For example, the sub
   * groups "Research", "Engineering", and "Sales and Marketing" all belong to the group "Company
   * A".
   */
  memberGroups?: MemberGroup[];
  /**
   * A list of users that belong to a group. For example, a list of interns all belong to the
   * "Interns" group.
   */
  memberUsers?: MemberUser[];
  s3PathforGroupMembers?: S3Path;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMembersSchema: Schema<GroupMembers> = s.object<GroupMembers>(
  {
    memberGroups: s.optional(s.array(s.lazy(() => memberGroupSchema))),
    memberUsers: s.optional(s.array(s.lazy(() => memberUserSchema))),
    s3PathforGroupMembers: s.optional(s.lazy(() => s3PathSchema)),
    _keysMap: {
      memberGroups: "MemberGroups",
      memberUsers: "MemberUsers",
      s3PathforGroupMembers: "S3PathforGroupMembers",
    },
  },
  { additionalProperties: s.json() },
);
