import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyLocationSchema, type KeyLocation } from "./key-location.js";

export type JwtTokenTypeConfiguration = {
  /** The location of the key. */
  keyLocation: KeyLocation;
  /** The signing key URL. */
  url?: string;
  /** The Amazon Resource Name (arn) of the secret. */
  secretManagerArn?: string;
  /** The user name attribute field. */
  userNameAttributeField?: string;
  /** The group attribute field. */
  groupAttributeField?: string;
  /** The issuer of the token. */
  issuer?: string;
  /** The regular expression that identifies the claim. */
  claimRegex?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jwtTokenTypeConfigurationSchema: Schema<JwtTokenTypeConfiguration> =
  s.object<JwtTokenTypeConfiguration>(
    {
      keyLocation: keyLocationSchema,
      url: s.optional(s.string()),
      secretManagerArn: s.optional(s.string()),
      userNameAttributeField: s.optional(s.string()),
      groupAttributeField: s.optional(s.string()),
      issuer: s.optional(s.string()),
      claimRegex: s.optional(s.string()),
      _keysMap: {
        keyLocation: "KeyLocation",
        url: "URL",
        secretManagerArn: "SecretManagerArn",
        userNameAttributeField: "UserNameAttributeField",
        groupAttributeField: "GroupAttributeField",
        issuer: "Issuer",
        claimRegex: "ClaimRegex",
      },
    },
    { additionalProperties: s.json() },
  );
