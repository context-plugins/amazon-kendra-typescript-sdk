import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The user context policy for the Amazon Kendra index. */
export const UserContextPolicyDescribeIndexResponse = {
  AttributeFilter: "ATTRIBUTE_FILTER",
  UserToken: "USER_TOKEN",
} as const;
export type UserContextPolicyDescribeIndexResponse =
  | (typeof UserContextPolicyDescribeIndexResponse)[keyof typeof UserContextPolicyDescribeIndexResponse]
  | (string & {});

export const userContextPolicyDescribeIndexResponseSchema: EnumSchema<UserContextPolicyDescribeIndexResponse> =
  s.enumOf<UserContextPolicyDescribeIndexResponse>(UserContextPolicyDescribeIndexResponse);
