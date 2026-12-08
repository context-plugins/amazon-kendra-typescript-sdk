import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The user context policy. If you're using an Amazon Kendra Gen AI Enterprise Edition index, you
 * can only use ATTRIBUTE_FILTER to filter search results by user context. If you're using an Amazon
 * Kendra Gen AI Enterprise Edition index and you try to use USER_TOKEN to configure user context
 * policy, Amazon Kendra returns a ValidationException error.
 */
export const UserContextPolicyUpdateIndexRequest = {
  AttributeFilter: "ATTRIBUTE_FILTER",
  UserToken: "USER_TOKEN",
} as const;
export type UserContextPolicyUpdateIndexRequest =
  | (typeof UserContextPolicyUpdateIndexRequest)[keyof typeof UserContextPolicyUpdateIndexRequest]
  | (string & {});

export const userContextPolicyUpdateIndexRequestSchema: EnumSchema<UserContextPolicyUpdateIndexRequest> =
  s.enumOf<UserContextPolicyUpdateIndexRequest>(UserContextPolicyUpdateIndexRequest);
