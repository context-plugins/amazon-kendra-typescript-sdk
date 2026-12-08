import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The user context policy. If you're using an Amazon Kendra Gen AI Enterprise Edition index, you
 * can only use ATTRIBUTE_FILTER to filter search results by user context. If you're using an Amazon
 * Kendra Gen AI Enterprise Edition index and you try to use USER_TOKEN to configure user context
 * policy, Amazon Kendra returns a ValidationException error. ATTRIBUTE_FILTER All indexed content
 * is searchable and displayable for all users. If you want to filter search results on user
 * context, you can use the attribute filters of _user_id and _group_ids or you can provide user and
 * group information in UserCon
 */
export const UserContextPolicy = {
  AttributeFilter: "ATTRIBUTE_FILTER",
  UserToken: "USER_TOKEN",
} as const;
export type UserContextPolicy = (typeof UserContextPolicy)[keyof typeof UserContextPolicy] | (string & {});

export const userContextPolicySchema: EnumSchema<UserContextPolicy> =
  s.enumOf<UserContextPolicy>(UserContextPolicy);
