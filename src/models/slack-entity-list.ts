import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SlackEntityList = {
  PublicChannel: "PUBLIC_CHANNEL",
  PrivateChannel: "PRIVATE_CHANNEL",
  GroupMessage: "GROUP_MESSAGE",
  DirectMessage: "DIRECT_MESSAGE",
} as const;
export type SlackEntityList = (typeof SlackEntityList)[keyof typeof SlackEntityList] | (string & {});

export const slackEntityListSchema: EnumSchema<SlackEntityList> = s.enumOf<SlackEntityList>(SlackEntityList);
