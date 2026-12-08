import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The identity store provider (mode) you want to use to get users and groups. IAM Identity Center
 * is currently the only available mode. Your users and groups must exist in an IAM Identity Center
 * identity source in order to use this mode.
 */
export const UserGroupResolutionMode = {
  AwsSso: "AWS_SSO",
  None: "NONE",
} as const;
export type UserGroupResolutionMode =
  | (typeof UserGroupResolutionMode)[keyof typeof UserGroupResolutionMode]
  | (string & {});

export const userGroupResolutionModeSchema: EnumSchema<UserGroupResolutionMode> =
  s.enumOf<UserGroupResolutionMode>(UserGroupResolutionMode);
