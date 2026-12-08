import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userGroupResolutionModeSchema, type UserGroupResolutionMode } from "./user-group-resolution-mode.js";

export type UserGroupResolutionConfiguration = {
  /**
   * The identity store provider (mode) you want to use to get users and groups. IAM Identity Center
   * is currently the only available mode. Your users and groups must exist in an IAM Identity
   * Center identity source in order to use this mode.
   */
  userGroupResolutionMode: UserGroupResolutionMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userGroupResolutionConfigurationSchema: Schema<UserGroupResolutionConfiguration> =
  s.object<UserGroupResolutionConfiguration>(
    {
      userGroupResolutionMode: userGroupResolutionModeSchema,
      _keysMap: {
        userGroupResolutionMode: "UserGroupResolutionMode",
      },
    },
    { additionalProperties: s.json() },
  );
