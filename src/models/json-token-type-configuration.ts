import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JsonTokenTypeConfiguration = {
  /** The user name attribute field. */
  userNameAttributeField: string;
  /** The group attribute field. */
  groupAttributeField: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jsonTokenTypeConfigurationSchema: Schema<JsonTokenTypeConfiguration> =
  s.object<JsonTokenTypeConfiguration>(
    {
      userNameAttributeField: s.string(),
      groupAttributeField: s.string(),
      _keysMap: {
        userNameAttributeField: "UserNameAttributeField",
        groupAttributeField: "GroupAttributeField",
      },
    },
    { additionalProperties: s.json() },
  );
