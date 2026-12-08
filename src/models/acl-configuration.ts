import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AclConfiguration = {
  /**
   * A list of groups, separated by semi-colons, that filters a query response based on user
   * context. The document is only returned to users that are in one of the groups specified in the
   * UserContext field of the Query API.
   */
  allowedGroupsColumnName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aclConfigurationSchema: Schema<AclConfiguration> = s.object<AclConfiguration>(
  {
    allowedGroupsColumnName: s.string(),
    _keysMap: {
      allowedGroupsColumnName: "AllowedGroupsColumnName",
    },
  },
  { additionalProperties: s.json() },
);
